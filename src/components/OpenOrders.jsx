export default function OpenOrders({ orders = [], onCancel }) {
  return (
    <div style={styles.panel}>
      <h3 style={{ margin: "0 0 12px", fontSize: "0.95rem" }}>
        My Open Orders ({orders.length})
      </h3>
      {orders.length === 0 ? (
        <div style={{ color: "#848e9c", fontSize: "0.84rem" }}>No active orders</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {orders.map((o) => (
            <div key={o.order_id} style={styles.row}>
              <span style={{ color: "#848e9c" }}>#{o.order_id}</span>
              <span style={{ color: o.side === "BUY" ? "#0ecb81" : "#f6465d", fontWeight: 600 }}>
                {o.side}
              </span>
              <span>${(o.price / 100).toFixed(2)}</span>
              <span>{o.qty}</span>
              <button onClick={() => onCancel(o.order_id)} style={styles.cancelBtn}>
                Cancel
              </button>
            </div>
          ))}
        </div>
      )}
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
  row: {
    display: "grid",
    gridTemplateColumns: "0.7fr 0.7fr 1fr 0.7fr auto",
    alignItems: "center",
    gap: 8,
    padding: "6px 8px",
    background: "#0b0e11",
    borderRadius: 6,
    fontSize: "0.82rem",
  },
  cancelBtn: {
    background: "#1c222b",
    color: "#eaecef",
    border: "1px solid #2b3139",
    borderRadius: 5,
    padding: "4px 10px",
    cursor: "pointer",
    fontSize: "0.78rem",
  },
};
