import { useState } from "react";

export default function OrderForm({ onSubmit }) {
  const [form, setForm] = useState({ side: "BUY", order_type: "LIMIT", price: 10000, qty: 10 });
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };
  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
      <select value={form.side} onChange={(e) => setForm({ ...form, side: e.target.value })}>
        <option value="BUY">BUY</option>
        <option value="SELL">SELL</option>
      </select>
      <select value={form.order_type} onChange={(e) => setForm({ ...form, order_type: e.target.value })}>
        <option value="LIMIT">LIMIT</option>
        <option value="MARKET">MARKET</option>
      </select>
      <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
      <input type="number" value={form.qty} onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })} />
      <button type="submit">Send Order</button>
    </form>
  );
}
