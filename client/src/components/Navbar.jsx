import { LogOut, Menu } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const titles = {
  "/": "Dashboard",
  "/transactions": "Transactions",
  "/budgets": "Budget management",
  "/goals": "Savings goals",
  "/reports": "Reports & analytics",
};

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="navbar">
      <button className="icon-btn menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
        <Menu size={22} />
      </button>
      <h1>{titles[pathname] || "ExpenseTrack"}</h1>
      <span className="navbar-tag">Personal Expense Tracker</span>
      <button className="icon-btn navbar-logout" onClick={handleLogout} aria-label={`Sign out ${user?.email || ""}`}>
        <LogOut size={18} />
        <span>Sign out</span>
      </button>
    </header>
  );
}
