import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:3000/auth/register",
        { username, email, password },
        { withCredentials: true }
      );
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-card">
        <form onSubmit={handleRegister} className="auth-form">
          <h2>Create Account</h2>
          {error && <div style={{ color: "var(--danger)", fontSize: "0.875rem", textAlign: "center" }}>{error}</div>}
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Choose a username"
            />
          </div>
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
              placeholder="Create a password"
            />
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: "1rem" }}>
            Register
          </button>
          <div style={{ textAlign: "center", fontSize: "0.875rem", color: "#94a3b8" }}>
            Already have an account? <Link to="/login" style={{ color: "var(--primary)" }}>Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
