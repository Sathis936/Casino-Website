import React from "react";
import "./DashboardStats.css";

const formatCurrency = (n) =>
  typeof n === "number"
    ? n.toLocaleString(undefined, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      })
    : n;

export default function DashboardStats({
  totalPlayers = 0,
  activeGames = 0,
  totalProfit = 0,
  totalDeposits = 0,
}) {
  const stats = [
    { title: "Total Players", value: totalPlayers, icon: "👤" },
    { title: "Active Games", value: activeGames, icon: "🎮" },
    { title: "Total Profit", value: formatCurrency(totalProfit), icon: "💰" },
    { title: "Total Deposits", value: formatCurrency(totalDeposits), icon: "💳" },
  ];

  return (
    <div className="cards-section">
      <h4 className="cards-heading">Overview</h4>
      <div className="cards-grid">
        {stats.map((s, i) => (
          <div className="card" key={i}>
            <div className="card-row">
              <div className="card-icon">{s.icon}</div>
              <div>
                <h5 className="card-title">{s.title}</h5>
                <p className="card-value">{s.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
