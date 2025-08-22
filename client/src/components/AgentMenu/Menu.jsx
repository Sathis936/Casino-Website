import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import { MdCancel } from "react-icons/md";
import "./Menu.css";

export default function MenuOption({ open, onClose }) {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const closeButtonRef = useRef(null);

  const fallbackUser = { name: "User", id: "N/A", avatar: "https://i.pravatar.cc/96?img=5" };
  let user = fallbackUser;
  try {
    const raw = localStorage.getItem("user");
    if (raw) user = { ...fallbackUser, ...JSON.parse(raw) };
  } catch {
    user = fallbackUser;
  }

  const goTo = (path) => {
    onClose?.();
    navigate(path);
  };

  const openAddUserModal = () => {
    const params = new URLSearchParams(search);
    params.set("add-user", "1");
    onClose?.();
    navigate(`${pathname}?${params.toString()}`, { replace: false });
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onEsc);
    const id = requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      window.removeEventListener("keydown", onEsc);
      cancelAnimationFrame(id);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const quickActions = [
    { label: "Add User +", onClick: openAddUserModal },
  ];

  const menuLinks = [
    { label: "Account", path: "/account" },
    { label: "Transactions", path: "/transactions" },
    { label: "Ticket", path: "/ticket" },
    { label: "History", path: "/history" },
    { label: "LOGOUT", path: "/logout", danger: true },
  ];

  return createPortal(
    <>
      <div className="menu-overlay show" onClick={onClose} aria-hidden="true" />
      <aside id="menuDrawer" className="menu-drawer open" role="dialog" aria-modal="true">
        <div className="drawer-header">
          <section className="profile">
            <div className="avatar">
              <img src={user.avatar} alt="User avatar" />
            </div>
            <div className="meta">
              <div className="name">{user.name}</div>
              <div className="sub">{user.id}</div>
            </div>
          </section>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-btn close-btn"
            onClick={onClose}
            aria-label="Close menu"
            title="Close"
          >
            <div className="cancel-icon"><MdCancel aria-hidden="true" /></div>
          </button>
        </div>

        <div className="quick-actions-grid">
          {quickActions.map((qa) => (
            <button key={qa.label} type="button" className="qa-item" onClick={qa.onClick}>
              <span>{qa.label}</span>
            </button>
          ))}
        </div>

        <ul className="menu-list">
          {menuLinks.map((link) => (
            <li key={link.label} className="menu-item-wrap">
              <button
                type="button"
                className={`menu-item ${link.danger ? "danger" : ""}`}
                onClick={() => goTo(link.path)}
                onKeyDown={(e) => e.key === "Enter" && goTo(link.path)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </>,
    document.body
  );
}

MenuOption.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
