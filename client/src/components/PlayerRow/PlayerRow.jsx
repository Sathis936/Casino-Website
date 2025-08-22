import React from "react";
import "./PlayerRow.css";

const PlayerRow = ({ player }) => {
  return (
    <tr className="player-row">
      <td className="player-info">
        <img src={player.image} alt={player.name} className="player-avatar" />
        <div>
          <strong>{player.name}</strong>
          <p>{player.status}</p>
        </div>
      </td>
      <td>{player.id}</td>
      <td>
        <p>{player.email}</p>
        <p>{player.phone}</p>
      </td>
      <td>{player.gamesPlayed}</td>
      <td>{player.gameId}</td>
      <td className={(player.profitLoss ?? 0) >= 0 ? "positive" : "negative"}>
        ${ (player.profitLoss ?? 0).toLocaleString() }
      </td>
      <td>
        ${ (player.deposit ?? 0).toLocaleString() }
      </td>
    </tr>
  );
};

export default PlayerRow;
