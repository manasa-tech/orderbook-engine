import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <main style={{ padding: 48, maxWidth: 800 }}>
      <h1>Price-Time Priority Exchange</h1>
      <p style={{ color: "var(--muted)" }}>
        Real-time Python heap matching engine, WebSocket order book depth, and batched PostgreSQL trade persistence.
      </p>
      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <Link to="/register"><button>Create Account</button></Link>
        <Link to="/login"><button>Login to Trade</button></Link>
      </div>
    </main>
  );
}
