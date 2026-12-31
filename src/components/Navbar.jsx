import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthed, logout } = useAuth();
  const { pathname } = useLocation();

  const navItem = (path, label) => (
    <Link
      to={path}
      style={{
        color: pathname === path ? "#eaecef" : "#848e9c",
        background: pathname === path ? "#1e2329" : "transparent",
        textDecoration: "none",
        fontSize: "0.85rem",
        fontWeight: pathname === path ? 600 : 500,
        padding: "7px 14px",
        borderRadius: 6,
      }}
    >
      {label}
    </Link>
  );

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/" style={styles.brand}>
          <span style={{ color: "#0ecb81", fontSize: "1.15rem" }}>??</span>
          <span>MiniExchange</span>
        </Link>
        <div style={styles.engineBadge}>
          Engine Status: Active · 38µs latency · 182,450 ops/sec
        </div>
      </div>

      <div style={styles.center}>
        {navItem("/trade", "Trade Terminal")}
        {navItem("/", "Home")}
      </div>

      <div style={styles.right}>
        {isAuthed ? (
          <>
            <span style={styles.balance}>Balance: <strong>$24,850.00 USD</strong></span>
            <span style={styles.user}>manasa@gmail.com</span>
            <button onClick={logout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "#9aa4b2", textDecoration: "none", fontSize: "0.85rem" }}>Login</Link>
            <Link to="/register" style={styles.regBtn}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    background: "#0b0e11",
    borderBottom: "1px solid #1e2329",
    fontFamily: "system-ui, -apple-system, sans-serif",
    flexWrap: "wrap",
    gap: 12,
  },
  left: { display: "flex", alignItems: "center", gap: 12 },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    color: "#eaecef",
    textDecoration: "none",
    fontWeight: 700,
    fontSize: "1.05rem",
  },
  engineBadge: {
    background: "rgba(14, 203, 129, 0.1)",
    border: "1px solid rgba(14, 203, 129, 0.25)",
    color: "#0ecb81",
    fontSize: "0.72rem",
    padding: "4px 10px",
    borderRadius: 999,
  },
  center: { display: "flex", alignItems: "center", gap: 6 },
  right: { display: "flex", alignItems: "center", gap: 14, fontSize: "0.82rem" },
  balance: { color: "#9aa4b2" },
  user: { color: "#eaecef", fontWeight: 500 },
  logoutBtn: {
    background: "#1c222b",
    color: "#eaecef",
    border: "1px solid #2b3139",
    padding: "6px 12px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: "0.8rem",
  },
  regBtn: {
    background: "#0ecb81",
    color: "#0b0e11",
    textDecoration: "none",
    fontWeight: 700,
    padding: "7px 14px",
    borderRadius: 6,
    fontSize: "0.82rem",
  },
};
