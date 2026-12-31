import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(`demo-token:${email}`);
    navigate("/trade");
  };

  return (
    <div style={styles.page}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.sub}>Start placing simulated LIMIT and MARKET orders.</p>

        <label style={styles.label}>Email</label>
        <input
          type="email"
          required
          placeholder="manasa@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          required
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.btn}>Create Account</button>

        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={{ color: "#0ecb81" }}>Login</Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 53px)",
    background: "#0b0e11",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    background: "#141920",
    border: "1px solid #2b3139",
    borderRadius: 12,
    padding: 28,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  title: { margin: 0, color: "#eaecef", fontSize: "1.4rem" },
  sub: { margin: "0 0 10px", color: "#848e9c", fontSize: "0.88rem" },
  label: { color: "#b7bdc6", fontSize: "0.82rem", marginTop: 4 },
  input: {
    background: "#0b0e11",
    border: "1px solid #2b3139",
    borderRadius: 6,
    padding: "10px 12px",
    color: "#eaecef",
    fontSize: "0.92rem",
    outline: "none",
  },
  btn: {
    marginTop: 12,
    background: "#0ecb81",
    color: "#0b0e11",
    border: "none",
    borderRadius: 6,
    padding: "11px 16px",
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
  },
  footer: { margin: "8px 0 0", color: "#848e9c", fontSize: "0.85rem", textAlign: "center" },
};
