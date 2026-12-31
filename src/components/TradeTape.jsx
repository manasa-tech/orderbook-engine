export default function TradeTape({ trades = [] }) {
  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <h3 style={{ margin: 0, fontSize: "0.92rem" }}>Recent Trades / Trade Tape</h3>
        <span style={styles.liveTag}>? Live</span>
      </div>

      <div style={styles.cols}>
        <span>Price (USD)</span>
        <span style={{ textAlign: "right" }}>Qty</span>
        <span style={{ textAlign: "right" }}>Side</span>
      </div>

      <div style={styles.list}>
        {trades.length === 0 ? (
          <div style={{ color: "#848e9c", fontSize: "0.8rem", paddingTop: 12 }}>Waiting for trades...</div>
        ) : (
          trades.map((t) => {
            const isBuy = t.maker_side === "SELL";
            return (
              <div key={t.trade_id} style={styles.row}>
                <span style={{ color: isBuy ? "#0ecb81" : "#f6465d" }}>{(t.price / 100).toFixed(2)}</span>
                <span style={{ textAlign: "right" }}>{t.qty}</span>
                <span style={{ textAlign: "right", color: isBuy ? "#0ecb81" : "#f6465d", fontWeight: 600 }}>
                  {isBuy ? "BUY" : "SELL"}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

const styles = {
  panel: { background: "#141920", border: "1px solid #2b3139", borderRadius: 12, padding: 16 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  liveTag: { color: "#0ecb81", fontSize: "0.72rem", background: "rgba(14,203,129,0.12)", padding: "3px 8px", borderRadius: 999 },
  cols: { display: "grid", gridTemplateColumns: "1fr 1fr 0.7fr", color: "#848e9c", fontSize: "0.72rem", marginBottom: 6 },
  list: { display: "flex", flexDirection: "column", gap: 4, maxHeight: 230, overflowY: "auto" },
  row: { display: "grid", gridTemplateColumns: "1fr 1fr 0.7fr", fontSize: "0.8rem", padding: "4px 0", borderBottom: "1px solid #1c222b" },
};
