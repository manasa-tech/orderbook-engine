import { useState } from "react";

export default function OrderForm({ onSubmit }) {
  const [side, setSide] = useState("BUY");
  const [orderType, setOrderType] = useState("LIMIT");
  const [price, setPrice] = useState(10000);
  const [qty, setQty] = useState(10);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ side, order_type: orderType, price: Number(price), qty: Number(qty) });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.panel}>
      <h3 style={{ margin: "0 0 12px", fontSize: "0.95rem" }}>Place Order</h3>

      <div style={styles.toggleRow}>
        <button
          type="button"
          onClick={() => setSide("BUY")}
          style={{
            ...styles.toggleBtn,
            background: side === "BUY" ? "#0ecb81" : "#1c222b",
            color: side === "BUY" ? "#0b0e11" : "#9aa4b2",
          }}
        >
          BUY
        </button>
        <button
          type="button"
          onClick={() => setSide("SELL")}
          style={{
            ...styles.toggleBtn,
            background: side === "SELL" ? "#f6465d" : "#1c222b",
            color: side === "SELL" ? "#fff" : "#9aa4b2",
          }}
        >
          SELL
        </button>
      </div>

      <div style={styles.toggleRow}>
        {["LIMIT", "MARKET"].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setOrderType(t)}
            style={{
              ...styles.typeBtn,
              borderColor: orderType === t ? "#eaecef" : "#2b3139",
              color: orderType === t ? "#eaecef" : "#848e9c",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <label style={styles.label}>Price (ticks, e.g. 10000 = $100.00)</label>
      <input
        type="number"
        disabled={orderType === "MARKET"}
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={styles.input}
      />

      <label style={styles.label}>Quantity</label>
      <input
        type="number"
        min="1"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        style={styles.input}
      />

      <div style={styles.totalRow}>
        <span>Est. Total</span>
        <span>${((Number(price) * Number(qty)) / 100).toFixed(2)}</span>
      </div>

      <button
        type="submit"
        style={{
          ...styles.submitBtn,
          background: side === "BUY" ? "#0ecb81" : "#f6465d",
          color: side === "BUY" ? "#0b0e11" : "#fff",
        }}
      >
        Place {side} Order
      </button>
    </form>
  );
}

const styles = {
  panel: {
    background: "#141920",
    border: "1px solid #2b3139",
    borderRadius: 10,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  toggleRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 },
  toggleBtn: {
    border: "none",
    borderRadius: 6,
    padding: "8px 0",
    fontWeight: 700,
    cursor: "pointer",
  },
  typeBtn: {
    background: "#0b0e11",
    border: "1px solid #2b3139",
    borderRadius: 6,
    padding: "6px 0",
    fontSize: "0.8rem",
    cursor: "pointer",
  },
  label: { color: "#848e9c", fontSize: "0.78rem", marginTop: 4 },
  input: {
    background: "#0b0e11",
    border: "1px solid #2b3139",
    borderRadius: 6,
    padding: "9px 10px",
    color: "#eaecef",
    fontSize: "0.9rem",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    color: "#b7bdc6",
    fontSize: "0.82rem",
    padding: "4px 0",
  },
  submitBtn: {
    border: "none",
    borderRadius: 6,
    padding: "11px 0",
    fontWeight: 700,
    cursor: "pointer",
    marginTop: 4,
  },
};
