import React from "react";
import "./TicketDetail.css";

const InfoLine = ({ k, v }) => (
  <div className="info-line">
    <div className="info-key">{k}</div>
    <div className="info-val">{v}</div>
  </div>
);

export default function TicketDetail({ ticket, onBack }) {
  return (
    <div className="wrapper">
      <div className="detail-container">
        <div className="box-head">
          <button className="btn-back" onClick={onBack}>◀ BACK</button>
          <div className="box-title">MY TICKET</div>
        </div>

        <div className="detail-meta">
          <div className="tag-pill small">
            <span className="tag-icon" aria-hidden>💬</span>
            {ticket.issue}
          </div>
          <div className="dot" />
          <div className="detail-date">{ticket.date}</div>
        </div>

        <div className="card-box">
          <InfoLine k="Reference Number" v={`#${ticket.id}`} />
          <InfoLine k="Subject" v={ticket.subject} />
          <InfoLine k="Description" v={ticket.description || "—"} />
        </div>

        <div className="chat-box">
          {ticket.messages?.map((m) => (
            <div key={m.id} className="chat-block">
              <div className="chat-date">{m.at}</div>
              <div className="chat-bubble">
                <div className="chat-text">{m.text}</div>
                <div className="chat-time">{m.time || "12:35 PM"}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
