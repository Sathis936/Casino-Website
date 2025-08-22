import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AgentNav.css";
import logo from "../../assets/logo.png";
import MenuOption from "../AgentMenu/Menu";   
import { FaRupeeSign } from "react-icons/fa";

export default function AgentNav() {            
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const username = "John";

  return (
    <header className="header">
      <div className="header-left">
        <img src={logo} alt="Good Luck Casino" className="site-logo" />
        <span className="site-name">
          GOOD LUCK <span className="site-name-color">CASINO</span>
        </span>
      </div>

      <div className="header-right">
        <span className="welcome-text">Welcome, {username}</span>

        <div className="wallet-wrap" role="group" aria-label="Wallet">
          <div className="pill pill-main">
            <span className="i" aria-hidden><FaRupeeSign /></span>
            <span className="v">0.00</span>
            <button
              type="button"
              className="plus"
              title="Add funds"
              aria-label="Add funds"
              onClick={() => navigate("/deposit")}
            >
              <div className="plus-btn">+</div>
            </button>
          </div>
        </div>

        <button
          type="button"
          className="ctl"
          aria-label="Open menu"
          onClick={() => setIsMenuOpen(true)}
        >
          <div className="menu-btn">≡</div>
        </button>
      </div>

      <MenuOption open={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}
