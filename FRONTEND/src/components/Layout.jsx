import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, Home, User, Smile } from "lucide-react";
import axios from "axios";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:3000/auth/logout", { withCredentials: true });
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
      navigate("/login");
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar glass">
        <div className="navbar-brand">
          <Smile className="brand-icon" />
          <h1>MOODIFY</h1>
        </div>
        <div className="navbar-links">
          {!isAuthPage ? (
            <>
              <Link to="/dashboard" className="nav-link">
                <Home size={18} /> Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-icon">
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link btn-primary">Register</Link>
            </>
          )}
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
