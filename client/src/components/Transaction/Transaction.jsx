import React, { useState, useEffect } from "react";
import './Transaction.css';
import {
  FaCheckCircle,
  FaFilter,
  FaCalendarAlt,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { MdCancel } from "react-icons/md";
import { AiFillClockCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [date, setDate] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://api.example.com/transactions");
        const data = await response.json();
        setTransactions(data);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const handleFilter = (type) => {
    if (filter === type) {
      setFilter("ALL");
    } else {
      setFilter(type);
    }
  };

  const filteredTransactions = transactions.filter((txn) => {
    let matchesType = filter === "ALL" || txn.type === filter;
    let matchesDate = !date || txn.date.includes(date);
    return matchesType && matchesDate;
  });

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <div className="transaction-page">
      <h1 className="page-title">Transactions</h1>

      <div className="withdrawable-balance">
        Withdrawable Balance: <span>₹ 39.57</span>
      </div>

      <div className="filter-bar">
        <button
          className={filter === "ALL" ? "filter-btn active" : "filter-btn"}
          onClick={() => handleFilter("ALL")}
        >
          <FaFilter className="filter-icon" /> ALL
        </button>



        <div className="filter-box date-box">
          <FaCalendarAlt className="date-icon" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <h3 className="history-title">Transaction History Records</h3>

      {loading ? (
        <p>Loading transactions...</p>
      ) : filteredTransactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        filteredTransactions.map((txn) => (
          <div key={txn.id} className="transaction-card">
            <div className="card-header" onClick={() => toggleExpand(txn.id)}>
              <span className="type-label">{txn.type}</span>
              {txn.status === "SUCCESSFUL" && (
                <span className="status success">
                  <FaCheckCircle /> Successful
                </span>
              )}
              {txn.status === "PENDING" && (
                <span className="status pending">
                  <AiFillClockCircle /> Pending
                </span>
              )}
              {txn.status === "FAILED" && (
                <span className="status failed">
                  <MdCancel /> Failed
                </span>
              )}
              <span className="amount">₹ {txn.amount}</span>

              <button className="expand-btn">
                {expanded === txn.id ? <FaChevronUp /> : <FaChevronDown />}
              </button>
            </div>

            {expanded === txn.id && (
              <div className="info-section">
                <div className="balance-info">
                  <h4>Balance Information</h4>
                  <p>
                    <strong>Previous Balance:</strong> ₹{txn.prevBalance}
                  </p>
                  <p>
                    <strong>Current Balance:</strong> ₹{txn.currBalance}
                  </p>
                </div>

                <div className="vertical-divider"></div>

                <div className="bank-info">
                  <h4>Bank Details</h4>
                  <p>
                    <strong>UTR Number:</strong> {txn.utr}
                  </p>
                  <p>
                    <strong>Date:</strong> {txn.date}
                  </p>
                </div>
              </div>
            )}

            <div className="date-time">{txn.date}</div>
          </div>
        ))
      )}
    </div>
  );
}   


