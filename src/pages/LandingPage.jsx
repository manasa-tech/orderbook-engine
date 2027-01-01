import { Link } from "react-router-dom";

const ASKS = [
  { price: "98,432.00", qty: "0.420", total: "8,432.00", depth: "55%" },
  { price: "98,430.50", qty: "1.150", total: "8,430.50", depth: "85%" },
  { price: "98,428.00", qty: "0.420", total: "8,428.00", depth: "45%" },
  { price: "98,426.50", qty: "0.210", total: "8,426.50", depth: "28%" },
];



const BIDS = [
  { price: "98,424.50", qty: "0.420", total: "8,424.50", depth: "60%" },
  { price: "98,423.00", qty: "1.150", total: "2,423.00", depth: "90%" },
  { price: "98,421.50", qty: "0.085", total: "985.00", depth: "25%" },
  { price: "98,420.00", qty: "0.210", total: "2,420.00", depth: "40%" },
];

const RECENT_TRADES = [
  { time: "11:20:04", price: "98,425.50", qty: "0.420", side: "BUY" },
  { time: "11:20:01", price: "98,424.00", qty: "1.150", side: "SELL" },
  { time: "11:19:58", price: "98,425.00", qty: "0.005", side: "BUY" },
  { time: "11:19:55", price: "98,425.50", qty: "0.210", side: "BUY" },
];

export default function LandingPage() {
  return (
    <div style={styles.page}>
      <main style={styles.container}>
        {/* Left Hero Section */}
        <section style={styles.hero}>
          <h1 style={styles.title}>
            Price-Time Priority
            <br />
            Exchange
          </h1>
          <p style={styles.subtitle}>
            Real-time Python heap matching engine, WebSocket order book depth,
            and batched PostgreSQL trade persistence.
          </p>

          <div style={styles.ctaRow}>
            <Link to="/register" style={styles.primaryBtn}>
              Create Account
            </Link>
            <Link to="/login" style={styles.secondaryBtn}>
              Login to Trade
            </Link>
          </div>

          <div style={styles.pillRow}>
            <span style={styles.pill}>? &lt;1ms Latency</span>
            <span style={styles.pill}>?? Live WebSockets</span>
            <span style={styles.pill}>?? Order Book Depth</span>
          </div>
        </section>

        {/* Right Live Order Book Preview Card */}
        <section style={styles.previewCard}>
          <div style={styles.cardHeader}>
            <div>
              <div style={styles.cardTitle}>LIVE ORDER BOOK</div>
              <div style={styles.pairRow}>
                <span style={styles.pairText}>BTC / USD</span>
                <span style={styles.lastPrice}>$98,425.50</span>
                <span style={styles.gain}>+2.45%</span>
              </div>
            </div>
            <div style={styles.liveBadge}>
              <span style={styles.liveDot} />
              LIVE
            </div>
          </div>

          <div style={styles.tableHead}>
            <span>Price (USD)</span>
            <span style={{ textAlign: "right" }}>Size (QTY)</span>
            <span style={{ textAlign: "right" }}>Total</span>
          </div>

          <div style={styles.bookSection}>
            {ASKS.map((row) => (
              <div key={row.price} style={styles.bookRow}>
                <div
                  style={{
                    ...styles.depthBar,
                    width: row.depth,
                    background: "rgba(246, 70, 93, 0.14)",
                  }}
                />
                <span style={{ color: "#f6465d", zIndex: 1 }}>{row.price}</span>
                <span style={{ textAlign: "right", zIndex: 1 }}>{row.qty}</span>
                <span style={{ textAlign: "right", zIndex: 1, color: "#848e9c" }}>
                  {row.total}
                </span>
              </div>
            ))}
          </div>

          <div style={styles.spreadBar}>
            <span>Spread: $1.00</span>
            <span>Last Price: $98,425.50</span>
          </div>

          <div style={styles.bookSection}>
            {BIDS.map((row) => (
              <div key={row.price} style={styles.bookRow}>
                <div
                  style={{
                    ...styles.depthBar,
                    width: row.depth,
                    background: "rgba(14, 203, 129, 0.14)",
                  }}
                />
                <span style={{ color: "#0ecb81", zIndex: 1 }}>{row.price}</span>
                <span style={{ textAlign: "right", zIndex: 1 }}>{row.qty}</span>
                <span style={{ textAlign: "right", zIndex: 1, color: "#848e9c" }}>
                  {row.total}
                </span>
              </div>
            ))}
          </div>

          <div style={styles.tradesHeader}>RECENT TRADES</div>
          <div style={styles.tradesList}>
            {RECENT_TRADES.map((t, i) => (
              <div key={i} style={styles.tradeRow}>
                <span style={{ color: "#848e9c" }}>{t.time}</span>
                <span style={{ color: t.side === "BUY" ? "#0ecb81" : "#f6465d" }}>
                  {t.price}
                </span>
                <span style={{ textAlign: "right" }}>{t.qty}</span>
                <span
                  style={{
                    textAlign: "right",
                    color: t.side === "BUY" ? "#0ecb81" : "#f6465d",
                  }}
                >
                  {t.side}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 53px)",
    background: "radial-gradient(circle at top right, #121c26 0%, #0b0e11 55%)",
    color: "#eaecef",
    display: "flex",
    alignItems: "center",
    padding: "48px 24px",
  },
  container: {
    maxWidth: 1180,
    width: "100%",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: 48,
    alignItems: "center",
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  title: {
    margin: 0,
    fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)",
    lineHeight: 1.1,
    fontWeight: 700,
    letterSpacing: "-0.02em",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  subtitle: {
    margin: 0,
    fontSize: "1.05rem",
    lineHeight: 1.6,
    color: "#9aa4b2",
    maxWidth: 500,
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  ctaRow: {
    display: "flex",
    gap: 14,
    flexWrap: "wrap",
    marginTop: 8,
  },
  primaryBtn: {
    background: "#0ecb81",
    color: "#0b0e11",
    fontWeight: 700,
    padding: "12px 24px",
    borderRadius: 8,
    textDecoration: "none",
    fontSize: "0.95rem",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  secondaryBtn: {
    background: "#141920",
    color: "#eaecef",
    border: "1px solid #2b3139",
    fontWeight: 600,
    padding: "12px 24px",
    borderRadius: 8,
    textDecoration: "none",
    fontSize: "0.95rem",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  pillRow: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginTop: 10,
  },
  pill: {
    background: "#141920",
    border: "1px solid #2b3139",
    color: "#b7bdc6",
    fontSize: "0.8rem",
    padding: "6px 12px",
    borderRadius: 999,
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  previewCard: {
    background: "#141920",
    border: "1px solid #2b3139",
    borderRadius: 14,
    padding: 20,
    boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
    fontSize: "0.82rem",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  cardTitle: {
    fontWeight: 700,
    fontSize: "0.85rem",
    letterSpacing: "0.04em",
    marginBottom: 4,
  },
  pairRow: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    fontSize: "0.78rem",
  },
  pairText: { color: "#848e9c" },
  lastPrice: { color: "#eaecef", fontWeight: 600 },
  gain: { color: "#0ecb81" },
  liveBadge: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    color: "#0ecb81",
    fontSize: "0.75rem",
    fontWeight: 600,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#0ecb81",
  },
  tableHead: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    color: "#848e9c",
    fontSize: "0.74rem",
    marginBottom: 6,
    padding: "0 6px",
  },
  bookSection: {
    display: "flex",
    flexDirection: "column",
    gap: 3,
  },
  bookRow: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    padding: "4px 6px",
    borderRadius: 4,
    overflow: "hidden",
  },
  depthBar: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    pointerEvents: "none",
  },
  spreadBar: {
    display: "flex",
    justifyContent: "space-between",
    background: "#1c222b",
    color: "#b7bdc6",
    padding: "7px 10px",
    borderRadius: 6,
    margin: "10px 0",
    fontSize: "0.76rem",
  },
  tradesHeader: {
    marginTop: 18,
    marginBottom: 8,
    color: "#848e9c",
    fontSize: "0.74rem",
    letterSpacing: "0.04em",
    fontWeight: 600,
  },
  tradesList: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
  },
  tradeRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr 0.7fr",
    fontSize: "0.76rem",
    padding: "2px 6px",
  },
};
