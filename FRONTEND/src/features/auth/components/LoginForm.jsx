import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:3000/auth/login",
        { email, password },
        { withCredentials: true }
      );
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-card">
        <form onSubmit={handleLogin} className="auth-form">
          <h2>Welcome Back</h2>
          {error && <div style={{ color: "var(--danger)", fontSize: "0.875rem", textAlign: "center" }}>{error}</div>}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: "1rem" }}>
            Login
          </button>
          <div style={{ textAlign: "center", fontSize: "0.875rem", color: "#94a3b8" }}>
            Don't have an account? <Link to="/register" style={{ color: "var(--primary)" }}>Register</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
