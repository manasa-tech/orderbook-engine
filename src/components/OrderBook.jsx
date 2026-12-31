export default function OrderBook({ bids = [], asks = [] }) {
  const maxQty = Math.max(1, ...bids.map((b) => b.qty), ...asks.map((a) => a.qty));
  const bestAsk = asks.length ? asks[asks.length - 1].price : null;
  const bestBid = bids.length ? bids[0].price : null;
  const spread = bestAsk !== null && bestBid !== null ? ((bestAsk - bestBid) / 100).toFixed(2) : "0.00";
  const mid = bestAsk !== null && bestBid !== null ? (((bestAsk + bestBid) / 2) / 100).toFixed(2) : "—";

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <h3 style={{ margin: 0, fontSize: "0.92rem" }}>Order Book (Top 10)</h3>
        <span style={{ color: "#848e9c", fontSize: "0.74rem" }}>Depth: 10 levels · Spread: ${spread}</span>
      </div>

      <div style={styles.cols}>
        <span>Price (USD)</span>
        <span style={{ textAlign: "right" }}>Size (QTY)</span>
        <span style={{ textAlign: "right" }}>Total</span>
      </div>

      <div style={styles.list}>
        {asks.map((a) => (
          <div key={a.price} style={styles.row}>
            <div style={{ ...styles.bar, width: `${(a.qty / maxQty) * 100}%`, background: "rgba(246,70,93,0.16)" }} />
            <span style={{ color: "#f6465d", zIndex: 1 }}>{(a.price / 100).toFixed(2)}</span>
            <span style={{ textAlign: "right", zIndex: 1 }}>{a.qty}</span>
            <span style={{ textAlign: "right", zIndex: 1, color: "#848e9c" }}>{((a.price * a.qty) / 100).toFixed(0)}</span>
          </div>
        ))}
      </div>

      <div style={styles.midBar}>
        <span style={{ color: "#848e9c" }}>Spread: ${spread}</span>
        <span style={{ color: "#0ecb81", fontWeight: 700 }}>Mid Price: ${mid}</span>
      </div>

      <div style={styles.list}>
        {bids.map((b) => (
          <div key={b.price} style={styles.row}>
            <div style={{ ...styles.bar, width: `${(b.qty / maxQty) * 100}%`, background: "rgba(14,203,129,0.16)" }} />
            <span style={{ color: "#0ecb81", zIndex: 1 }}>{(b.price / 100).toFixed(2)}</span>
            <span style={{ textAlign: "right", zIndex: 1 }}>{b.qty}</span>
            <span style={{ textAlign: "right", zIndex: 1, color: "#848e9c" }}>{((b.price * b.qty) / 100).toFixed(0)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  panel: { background: "#141920", border: "1px solid #2b3139", borderRadius: 12, padding: 16 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  cols: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", color: "#848e9c", fontSize: "0.72rem", marginBottom: 6, padding: "0 6px" },
  list: { display: "flex", flexDirection: "column", gap: 3, minHeight: 110 },
  row: { position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "4px 6px", borderRadius: 4, fontSize: "0.82rem", overflow: "hidden" },
  bar: { position: "absolute", top: 0, right: 0, bottom: 0, pointerEvents: "none" },
  midBar: { display: "flex", justifyContent: "space-between", background: "#1c222b", padding: "7px 10px", borderRadius: 6, margin: "10px 0", fontSize: "0.78rem" },
};
