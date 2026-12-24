export default function OrderBook({ bids, asks }) {
  return (
    <div>
      <h3>Order Book (Top 10)</h3>
      {asks.map((a) => (
        <div key={a.price} style={{ display: "flex", justifyContent: "space-between", color: "var(--red)" }}>
          <span>{(a.price / 100).toFixed(2)}</span>
          <span>{a.qty}</span>
        </div>
      ))}
      <hr style={{ borderColor: "var(--border)" }} />
      {bids.map((b) => (
        <div key={b.price} style={{ display: "flex", justifyContent: "space-between", color: "var(--green)" }}>
          <span>{(b.price / 100).toFixed(2)}</span>
          <span>{b.qty}</span>
        </div>
      ))}
    </div>
  );
}
