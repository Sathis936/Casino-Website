import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useSearchParams,
} from "react-router-dom";
import "./App.css";
import AgentNav from "./components/AgentNav/AgentNav.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Dashboard from "./Pages/Dashboard/Dashboard.jsx";
import PlayerManagement from "./Pages/PlayerManagement.jsx";
import AddUser from "./Pages/AddUser/AddUser.jsx";
import Account from './components/Account/Account.jsx';
import History from './components/History/History.jsx';
import TicketList from './components/Ticket/Ticket/TicketList.jsx';
import Transaction from './components/Transaction/Transaction.jsx';

function DashboardHome() {
  return (
    <div className="dashboard-home">  
      <Dashboard />
      <PlayerManagement />
    </div>
  );
}

function AppShell() {
  const [params, setParams] = useSearchParams();
  const showAddUser = params.get("add-user") === "1";

  const closeAddUser = () => {
    params.delete("add-user");
    setParams(params, { replace: true });
  };

  return (
    <div className="app-shell">
      <AgentNav />

      <main className="page-wrap">
        <Outlet />
      </main>

      <Footer />
      <AddUser open={showAddUser} onClose={closeAddUser} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/players" element={<PlayerManagement />} />

          {/* ✅ New route: History */}
          <Route path="/history" element={<History />} />
          <Route path="/account" element={<Account />} />
          <Route path="/ticket" element={<TicketList />} />
          <Route path="/transactions" element={<Transaction/>} />

        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
