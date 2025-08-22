import React from "react";
import "./PlayerTable.css";
import PlayerRow from "../PlayerRow/PlayerRow";

const PlayerTable = ({ players }) => {
  // Map backend data to PlayerRow props
 const mappedPlayers = players.map((p) => ({
  image: p.image_url,       
  name: p.player_name,
  id: p.player_id,
  phone: p.contact,
  gamesPlayed: p.games_played,
  gameId: p.game_id,
  profitLoss: p.profit_loss,
  deposit: p.deposit
}));

  return (
    <div className="player-table-container">
      <table className="player-table">
        <thead>
          <tr>
            <th>Player Name</th>
            <th>Player ID</th>
            <th>Contact</th>
            <th>Games Played</th>
            <th>Game ID</th>
            <th>Profit/Loss</th>
            <th>Deposit</th>
          </tr>
        </thead>
        <tbody>
          {mappedPlayers.length > 0 ? (
            mappedPlayers.map((player, index) => (
              <PlayerRow key={index} player={player} />
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "20px" }}>
                No players found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PlayerTable;
