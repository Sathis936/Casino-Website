import { pool } from "./db.js";

function buildRangeFilters({ from, to }) {
  const p = {};
  const plays = [];
  const deps = [];
  if (from) { plays.push("pl.played_at >= :from"); deps.push("d.created_at >= :from"); p.from = from; }
  if (to)   { plays.push("pl.played_at < DATE_ADD(:to, INTERVAL 1 DAY)"); deps.push("d.created_at < DATE_ADD(:to, INTERVAL 1 DAY)"); p.to = to; }
  return {
    p,
    playsWhere: plays.length ? `WHERE ${plays.join(" AND ")}` : "",
    depsWhere:  deps.length ? `WHERE ${deps.join(" AND ")}` : ""
  };
}

export async function fetchStats({ from, to }) {
  const { p, playsWhere, depsWhere } = buildRangeFilters({ from, to });
  const conn = await pool.getConnection();
  try {
    const [[games]] = await conn.query(
      `SELECT COUNT(DISTINCT pl.game_id) AS games FROM plays pl ${playsWhere}`, p);

    const [[winners]] = await conn.query(
      `SELECT COUNT(*) AS winners FROM (
         SELECT player_id, SUM(payout_cents - stake_cents) AS net
         FROM plays pl ${playsWhere}
         GROUP BY player_id HAVING net > 0
       ) t`, p);

    const [[profit]] = await conn.query(
      `SELECT COALESCE(SUM(stake_cents - payout_cents),0) AS profit_cents
       FROM plays pl ${playsWhere}`, p);

    const [[deps]] = await conn.query(
      `SELECT COALESCE(SUM(d.amount_cents),0) AS deposit_cents
       FROM deposits d ${depsWhere}`, p);

    const [[players]] = await conn.query(
      `SELECT COUNT(*) AS total_players FROM players`);

    const [[activeGames]] = await conn.query(
      from || to
        ? `SELECT COUNT(DISTINCT pl.game_id) AS cnt FROM plays pl ${playsWhere}`
        : `SELECT COUNT(DISTINCT pl.game_id) AS cnt
           FROM plays pl WHERE pl.played_at >= NOW() - INTERVAL 1 DAY`, p);

    return {
      games: games.games,
      winners: winners.winners,
      profit_cents: profit.profit_cents,
      deposit_cents: deps.deposit_cents,
      total_players: players.total_players,
      active_games: activeGames.cnt
    };
  } finally {
    conn.release();
  }
}

function buildPlayerFilters({ q, status, profit }) {
  const where = [];
  const having = [];
  const params = {};

  if (q) { where.push(`(p.name LIKE :q OR p.phone LIKE :q OR p.player_id LIKE :q)`); params.q = `%${q}%`; }
  if (status && status !== "All") { where.push(`p.status = :status`); params.status = status; }
  if (profit === "Profit") having.push("net_cents > 0");
  if (profit === "Loss")  having.push("net_cents < 0");

  return {
    whereSql: where.length ? `WHERE ${where.join(" AND ")}` : "",
    havingSql: having.length ? `HAVING ${having.join(" AND ")}` : "",
    params
  };
}

export async function fetchPlayers({ q, status = "All", profit = "All", page = 1, limit = 20 }) {
  const { whereSql, havingSql, params } = buildPlayerFilters({ q, status, profit });
  params.limit = Number(limit);
  params.offset = (Number(page) - 1) * Number(limit);

  const [rows] = await pool.query(
    `SELECT
        v.id, v.player_id, v.player_info,v.phone,
        v.games_played, v.last_game_code AS game_code,
        (v.total_payout_cents - v.total_stake_cents) AS net_cents,
        v.deposit_cents,
        p.avatar_url
     FROM v_player_aggregates v
     LEFT JOIN players p ON p.id = v.id
     ${whereSql}
     ${havingSql}
     ORDER BY v.player_info
     LIMIT :limit OFFSET :offset`, params);

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM (
        SELECT v.id, (v.total_payout_cents - v.total_stake_cents) AS net_cents
        FROM v_player_aggregates v
        LEFT JOIN players p ON p.id = v.id
        ${whereSql}
        ${havingSql}
     ) t`, params);

  return { rows, total };
}

export async function fetchPlayerById(id) {
  const [[player]] = await pool.query(
    `SELECT 
         v.id,
         v.player_id,
         v.player_info,         
         p.contact,    
         v.games_played,
         v.last_game_code AS game_code,
         v.total_stake_cents,
         v.total_payout_cents,
         (v.total_payout_cents - v.total_stake_cents) AS net_cents,
         v.deposit_cents,
         p.avatar_url
     FROM v_player_aggregates v
     LEFT JOIN players p ON p.id = v.id
     WHERE v.id = :id`,
    { id }
  );

  if (!player) return null;

  const [recentPlays] = await pool.query(
    `SELECT 
         pl.id,
         pl.game_id,                 
         g.game_code,
         pl.stake_cents,
         pl.payout_cents,
         pl.played_at
     FROM plays pl
     LEFT JOIN games g ON g.id = pl.game_id   
     WHERE pl.player_id = :id
     ORDER BY pl.played_at DESC
     LIMIT 20`,
    { id }
  );

  return { player, recentPlays };
}

export async function createDeposit({ playerId, amountUSD }) {
  await pool.query(
    `INSERT INTO deposits (player_id, amount_cents, created_at)
     VALUES (:playerId, :amount, NOW())`,
    { playerId: Number(playerId), amount: Math.round(Number(amountUSD) * 100) }
  );
}
