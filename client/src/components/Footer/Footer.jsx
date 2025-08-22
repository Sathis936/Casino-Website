import React from "react";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <h2 className="heading brand">GoodLuck Casino</h2>
        <div className="footer__wrapper">
          <div className="col">
            <h3 className="heading">Menu</h3>
            <ul className="links">
              <li><a href="/buycoin">Buy Coin</a></li>
              <li><a href="/livecasino">Live Casino</a></li>
              <li><a href="/tournament">Tournaments</a></li>
            </ul>
          </div>
            <div className="col">
            <h3 className="heading">Quick Links</h3>
            <ul className="links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/promotion">Promotion  </a></li>
            </ul>
          </div>

          <div className="col">
            <h3 className="heading">Get In Touch</h3>
            <p className="col-white">Email: info@GoodLuckCasino.com</p>
            <p className="col-white">Address: Chennai, India</p>
          </div>
        </div>

        <div className="bottom">
          <p>© {new Date().getFullYear()} GoodLuck Casino. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}