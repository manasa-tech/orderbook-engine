export default function OpenOrders({ orders = [], onCancel }) {
  return (
    <div style={{ marginTop: 16 }}>
      <h3>Open the Orders </h3>
      {orders.length === 0 ? (
        <div style={{ color: "var(--muted)" }}>No active orders</div>
      ) : (
        orders.map((o) => (
          <div key={o.order_id} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
            <span>#{o.order_id} {o.side} {o.qty} @ {(o.price / 100).toFixed(2)}</span>
            <button onClick={() => onCancel(o.order_id)}>Cancel</button>
          </div>
        ))
      )}
    </div>
  );
}
