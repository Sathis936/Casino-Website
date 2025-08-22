

import { pool } from "./db.js";
import { centsToUSD, toInt } from "./utils.js";
import { fetchStats, fetchPlayers, fetchPlayerById, createDeposit } from "./services.js";

export async function getStats(req, res, next) {
  try {
    const { from, to } = req.query;
    const s = await fetchStats({ from, to });
    res.json({
      gameStatistics: {
        games: s.games,
        winners: s.winners,
        profitsUSD: centsToUSD(s.profit_cents),
        reportsThisMonth: 1
      },
      overview: {
        totalPlayers: s.total_players,
        activeGames: s.active_games,
        totalProfitUSD: centsToUSD(s.profit_cents),
        totalDepositsUSD: centsToUSD(s.deposit_cents)
      }
    });
  } catch (e) { next(e); }
}

/* GET /api/players */
export async function listPlayers(req, res) {
  try {
    console.log("[listPlayers] Fetching players...");

    const [rows] = await pool.query(`
      SELECT 
        avatar_url AS image_url,         -- matches frontend p.image_url
        profile_name AS player_name,     -- matches frontend p.player_name
        player_id,                       -- matches frontend p.player_id
        contact,                         -- matches frontend p.contact
        games_played,                    -- matches frontend p.games_played
        game_id,                         -- matches frontend p.game_id
        profit_loss,                     -- matches frontend p.profit_loss
        deposit                          -- matches frontend p.deposit
      FROM players
    `);

    console.log("[listPlayers] Rows fetched:", rows.length);
    res.json(rows);
  } catch (err) {
    console.error("[listPlayers] Error fetching players:", err);
    res.status(500).json({ error: "Failed to fetch players" });
  }
}

/* GET /api/players/:id */
export async function getPlayer(req, res, next) {
  try {
    const id = Number(req.params.id);
    const result = await fetchPlayerById(id);
    if (!result) return res.status(404).json({ error: "Not found" });

    const { player, recentPlays } = result;
    res.json({
      id: player.id,
      playerId: player.player_code,
      player_info: player.player_info,
      phone: player.phone,
      avatarUrl: player.avatar_url, 
      depositUSD: centsToUSD(player.deposit_cents),
      gamesPlayed: Number(player.games_played),
      netUSD: centsToUSD(player.total_payout_cents - player.total_stake_cents),
      recentPlays: recentPlays.map(p => ({
        id: p.id,
        gameId: p.game_code,
        stakeUSD: centsToUSD(p.stake_cents),
        payoutUSD: centsToUSD(p.payout_cents),
        playedAt: p.played_at
      }))
    });
  } catch (e) { next(e); }
}

/* POST /api/deposits */
export async function postDeposit(req, res, next) {
  try {
    const { playerId, amountUSD } = req.body || {};
    if (!playerId || !amountUSD) return res.status(400).json({ error: "playerId and amountUSD required" });
    await createDeposit({ playerId, amountUSD });
    res.status(201).json({ ok: true });
  } catch (e) { next(e); }
}