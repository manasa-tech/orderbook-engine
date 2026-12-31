export default function OpenOrders({ orders = [], onCancel }) {
  return (
    <div style={styles.panel}>
      <h3 style={{ margin: "0 0 12px", fontSize: "0.92rem" }}>My Open Orders ({orders.length})</h3>
      <div style={styles.tableHead}>
        <span>Order ID</span>
        <span>Type</span>
        <span>Side</span>
        <span>Price</span>
        <span>Qty</span>
        <span style={{ textAlign: "right" }}>Action</span>
      </div>

      {orders.length === 0 ? (
        <div style={{ color: "#848e9c", fontSize: "0.8rem", paddingTop: 10 }}>No active orders</div>
      ) : (
        orders.map((o) => (
          <div key={o.order_id} style={styles.row}>
            <span style={{ color: "#848e9c" }}>#{o.order_id}</span>
            <span>{o.order_type}</span>
            <span style={{ color: o.side === "BUY" ? "#0ecb81" : "#f6465d", fontWeight: 700 }}>{o.side}</span>
            <span>${(o.price / 100).toFixed(2)}</span>
            <span>{o.qty}</span>
            <div style={{ textAlign: "right" }}>
              <button onClick={() => onCancel(o.order_id)} style={styles.cancelBtn}>Cancel</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  panel: { background: "#141920", border: "1px solid #2b3139", borderRadius: 12, padding: 16 },
  tableHead: { display: "grid", gridTemplateColumns: "0.8fr 0.8fr 0.7fr 1fr 0.6fr 0.8fr", color: "#848e9c", fontSize: "0.72rem", paddingBottom: 8, borderBottom: "1px solid #1e2329" },
  row: { display: "grid", gridTemplateColumns: "0.8fr 0.8fr 0.7fr 1fr 0.6fr 0.8fr", alignItems: "center", fontSize: "0.8rem", padding: "8px 0", borderBottom: "1px solid #1c222b" },
  cancelBtn: { background: "rgba(246,70,93,0.12)", color: "#f6465d", border: "1px solid rgba(246,70,93,0.35)", borderRadius: 5, padding: "4px 10px", cursor: "pointer", fontSize: "0.74rem", fontWeight: 600 },
};
