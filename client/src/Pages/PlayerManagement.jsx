import React, { useState, useEffect } from "react";
import axios from "axios";
import DashboardStats from "../components/DashboardStats/DashboardStats";
import PlayerTable from "../components/PlayerTable/PlayerTable";
import "./PlayerManagement.css";

const PlayerManagement = () => {
  const [players, setPlayers] = useState([]);
  const [stats, setStats] = useState({
    totalPlayers: 0,
    activeGames: 0,
    totalProfitUSD: 0,
    totalDepositsUSD: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [profitFilter, setProfitFilter] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/stats")
      .then((res) => setStats(res.data.overview))
      .catch((err) => console.error("Error fetching stats:", err));

    axios
      .get("http://localhost:4000/api/players")
      .then((response) => {
        setPlayers(response.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching players:", err);
        setError("Failed to load players.");
        setLoading(false);
      });
  }, []);

  const filteredPlayers = players.filter((player) => {
    const term = searchTerm.toLowerCase();

    const matchesSearch =
      (player?.name || "").toLowerCase().includes(term) ||
      (player?.playerId || "").toLowerCase().includes(term) ||
      (player?.contact?.phone || "").toLowerCase().includes(term) ||
      (player?.gameId || "").toLowerCase().includes(term);

    const matchesStatus =
      statusFilter === "All" || player?.status === statusFilter;

    const matchesProfit =
      profitFilter === "All" ||
      (profitFilter === "Profit" && (player?.profitLossUSD || 0) > 0) ||
      (profitFilter === "Loss" && (player?.profitLossUSD || 0) < 0);

    return matchesSearch && matchesStatus && matchesProfit;
  });

  if (loading) return <p>Loading players...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="player-management">
      <DashboardStats
        totalPlayers={stats.totalPlayers}
        activeGames={stats.activeGames.toLocaleString()}
        totalProfit={stats.totalProfitUSD.toLocaleString()}
        totalDeposits={stats.totalDepositsUSD.toLocaleString()}
      />

      <div className="player-filters">
        <h2 className="player-title">Player Management</h2>
        <div className="filters-right">
          <input
            type="text"
            placeholder="Search by Name, ID, Phone, or Game ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <select
            value={profitFilter}
            onChange={(e) => setProfitFilter(e.target.value)}
            className="status-filter"
          >
            <option value="All">All Profits/Losses</option>
            <option value="Profit">Profit Only</option>
            <option value="Loss">Loss Only</option>
          </select>
        </div>
      </div>
      <PlayerTable players={filteredPlayers} />
    </div>
  );
};

export default PlayerManagement;
