export default function TradeTape({ trades = [] }) {
  return (
    <div style={styles.panel}>
      <h3 style={{ margin: "0 0 12px", fontSize: "0.95rem" }}>Recent Trades / Trade Tape</h3>
      <div style={styles.cols}>
        <span>Price (USD)</span>
        <span style={{ textAlign: "right" }}>Qty</span>
        <span style={{ textAlign: "right" }}>ID</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {trades.length === 0 ? (
          <div style={{ color: "#848e9c", fontSize: "0.84rem" }}>Waiting for trades...</div>
        ) : (
          trades.map((t) => (
            <div key={t.trade_id} style={styles.row}>
              <span style={{ color: t.maker_side === "SELL" ? "#0ecb81" : "#f6465d" }}>
                {(t.price / 100).toFixed(2)}
              </span>
              <span style={{ textAlign: "right" }}>{t.qty}</span>
              <span style={{ textAlign: "right", color: "#848e9c" }}>#{t.trade_id}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  panel: {
    background: "#141920",
    border: "1px solid #2b3139",
    borderRadius: 10,
    padding: 16,
  },
  cols: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 0.7fr",
    color: "#848e9c",
    fontSize: "0.75rem",
    marginBottom: 6,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 0.7fr",
    fontSize: "0.82rem",
    padding: "4px 0",
    borderBottom: "1px solid #1c222b",
  },
};
