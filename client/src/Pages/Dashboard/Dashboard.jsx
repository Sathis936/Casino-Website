import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Dashboard.css";

export default function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:4000/api/stats")
      .then(res => {
        const s = res.data.gameStatistics;
        setItems([
          { label: "Games", value: s.games, unit: "games", note: "$20,000 in bets", progress: (s.games / 100) * 100, icon: "🎮" },
          { label: "Winners", value: s.winners, unit: "players", note: "$10,000 in winnings", progress: (s.winners / 100) * 100, icon: "🏆" },
          { label: "Profits", value: s.profitsUSD, unit: "USD", note: "$15,000 deposits", progress: (s.profitsUSD / 20000) * 100, icon: "💰" },
          { label: "Reports", value: s.reportsThisMonth, unit: "Monthly report", note: "$30,000 total", progress: 40, icon: "📊" }
        ]);
      })
      .catch(err => console.error("Error fetching stats:", err));
  }, []);

  return (
    <div className="cards-section">
      <h4 className="cards-heading">Game Statistics</h4>
      <div className="cards-grid">
        {items.map((item, idx) => (
          <div className="card" key={idx}>
            <div className="card-row">
              <div className="card-icon">{item.icon}</div>
              <div>
                <h5 className="card-title">{item.label}</h5>
                <p className="card-value">
                  {item.value} {item.unit}
                </p>
              </div>
            </div>

            <div className="card-bar">
              <div className="card-bar-fill" style={{ width: `${item.progress}%` }} />
            </div>

            {item.note && <small className="card-note">{item.note}</small>}
          </div>
        ))}
      </div>
    </div>
  );
}
