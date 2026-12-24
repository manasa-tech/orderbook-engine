export default function TradeTape({ trades }) {
  return (
    <div>
      <h3>Recent Trades</h3>
      {trades.map((t) => (
        <div key={t.trade_id} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", padding: "4px 0" }}>
          <span style={{ color: t.maker_side === "SELL" ? "var(--green)" : "var(--red)" }}>{(t.price / 100).toFixed(2)}</span>
          <span>{t.qty}</span>
          <span style={{ color: "var(--muted)" }}>#{t.trade_id}</span>
        </div>
      ))}
    </div>
  );
}
