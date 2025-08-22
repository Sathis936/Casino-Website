import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { cn } from "../utils/cn"; 

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-[#f7f8fc]">
      <aside className="w-64 border-r bg-white">
        <div className="p-4 text-lg font-semibold">Menu</div>
        <nav className="px-2 space-y-1">
          <MenuItem to="/deposit" label="Deposit" />
          <MenuItem to="/withdraw" label="Withdraw" />
          <MenuItem to="/account" label="Account" />
          <MenuItem to="/transactions" label="Transactions" />
          <MenuItem to="/promotions" label="Promotions" />
          <MenuItem to="/history" label="History" />
          <MenuItem to="/logout" label="Logout" danger />
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

function MenuItem({ to, label, danger }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "block rounded-md px-3 py-2 text-sm",
          danger
            ? "text-red-600 hover:bg-red-50"
            : "text-gray-700 hover:bg-gray-100",
          isActive && !danger && "bg-yellow-100 font-medium",
          isActive && danger && "bg-red-100"
        )
      }
    >
      {label}
    </NavLink>
  );
}

