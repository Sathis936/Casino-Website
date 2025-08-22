import React, { useState } from "react";
import "./NewTicketForm.css";

export default function NewTicketForm({ onBack, onSubmit }) {
  const [issue, setIssue] = useState("");
  const [subject, setSubject] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);

  const handleIssueChange = (e) => {
    setIssue(e.target.value);
    setSubject("");
    setDesc("");
  };

  const handleSubjectChange = (e) => {
    setSubject(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTicket = {
      id: Date.now().toString().slice(-6),
      issue,
      subject,
      description: desc,
      date: new Date().toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "Open",
      file,
      messages: [],
    };
    onSubmit?.(newTicket);
  };

  return (
    <div className="wrapper">
      <div className="box">
        <div className="box-head">
          <button className="btn-back" onClick={onBack}>
            ◀ BACK
          </button>
          <div className="box-title">Raise your ticket</div>
        </div>

        <form className="form-fields" onSubmit={handleSubmit}>
          <label className="field-group">
            <span className="field-label">Please Select Issue</span>
            <div className="dropdown">
              <select value={issue} onChange={handleIssueChange}>
                <option value="">—</option>
                <option>Deposit/Withdrawal</option>
                <option>Account</option>
                <option>Gameplay</option>
                <option>Other</option>
              </select>
              <span className="dropdown-caret">▾</span>
            </div>
          </label>

          <label className="field-group">
            <span className="field-label">Please Select Subject</span>
            <div className="dropdown">
              <select value={subject} onChange={handleSubjectChange}>
                <option value="">—</option>
                <option>Balance deducted wrongly</option>
                <option>Winning not added</option>
                <option>Deposit pending</option>
              </select>
              <span className="dropdown-caret">▾</span>
            </div>
          </label>

          <label className="field-group">
            <span className="field-label">Description</span>
            <textarea
              maxLength={500}
              placeholder="Please Enter Your Description..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <div className="char-count">{desc.length}/500</div>
          </label>

          <div className="upload-box">
            <label className="upload-btn">
              <input
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                hidden
              />
              <span className="clip" aria-hidden>
                📎
              </span>
              Upload File
            </label>
            <span className="file-display">
              {file ? file.name : "No file chosen"}
            </span>
          </div>

          <button className="btn-submit" type="submit">
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  );
}
