import React, { useState } from "react";
import "./TicketList.css";
import NewTicketForm from "./NewTicketForm";
import TicketDetail from "./TicketDetail";

const StatusTag = ({ status }) => (
  <span className={`status-tag ${status.toLowerCase()}`}>{status}</span>
);

const IssueTag = ({ label, onClick }) => (
  <span className="tag-pill" onClick={onClick}>
    <span className="tag-icon" aria-hidden>💬</span>
    {label}
    <span className="tag-arrow" aria-hidden>›</span>
  </span>
);

export default function TicketList() {
  const [view, setView] = useState("list");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [tickets, setTickets] = useState([]);

  const handleAddTicket = (newTicket) => {
    setTickets((prev) => [newTicket, ...prev]);
    setView("list");
  };

  return (
    <div className="list-container">
      {view === "list" && (
        <>
          <div className="top-bar">
            <button className="btn-add" onClick={() => setView("form")}>
              ADD NEW QUERY
            </button>
          </div>

          <div className="data-table">
            <div className="table-head">
              <div>Issue</div>
              <div>Reference Number</div>
              <div>Subject</div>
              <div>Date</div>
              <div>Status</div>
            </div>

            {tickets.length === 0 ? (
              <div className="no-records">No tickets found. Please add one.</div>
            ) : (
              tickets.map((t) => (
                <div key={t.id} className="table-row">
                  <div>
                    <IssueTag
                      label={t.issue}
                      onClick={() => {
                        setSelectedTicket(t);
                        setView("detail");
                      }}
                    />
                  </div>
                  <div className="ref-code">#{t.id}</div>
                  <div className="text-ellipsis">{t.subject}</div>
                  <div>{t.date}</div>
                  <div><StatusTag status={t.status} /></div>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {view === "form" && (
        <NewTicketForm
          onBack={() => setView("list")}
          onSubmit={handleAddTicket}
        />
      )}

      {view === "detail" && selectedTicket && (
        <TicketDetail
          ticket={selectedTicket}
          onBack={() => setView("list")}
        />
      )}
    </div>
  );
}
