import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthed, logout } = useAuth();
  const { pathname } = useLocation();

  const linkStyle = (path) => ({
    color: pathname === path ? "#eaecef" : "#9aa4b2",
    textDecoration: "none",
    fontSize: "0.9rem",
    fontWeight: pathname === path ? 600 : 400,
    padding: "6px 10px",
    borderRadius: 6,
  });

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 24px",
        background: "#0b0e11",
        borderBottom: "1px solid #1e2329",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          color: "#eaecef",
          textDecoration: "none",
          fontWeight: 700,
          fontSize: "1.05rem",
        }}
      >
        <span style={{ color: "#0ecb81", fontSize: "1.2rem" }}>??</span>
        <span>MiniExchange</span>
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Link to="/" style={linkStyle("/")}>Home</Link>
        <Link to="/trade" style={linkStyle("/trade")}>Trade</Link>
        {!isAuthed ? (
          <>
            <Link to="/login" style={linkStyle("/login")}>Login</Link>
            <Link
              to="/register"
              style={{
                background: "#0ecb81",
                color: "#0b0e11",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.85rem",
                padding: "7px 14px",
                borderRadius: 6,
              }}
            >
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={logout}
            style={{
              background: "#1c222b",
              color: "#eaecef",
              border: "1px solid #2b3139",
              padding: "6px 14px",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: "0.85rem",
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
