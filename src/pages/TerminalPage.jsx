import { useOrderBook } from "../hooks/useOrderBook";
import OrderBook from "../components/OrderBook";
import OrderForm from "../components/OrderForm";
import OpenOrders from "../components/OpenOrders";
import TradeTape from "../components/TradeTape";
import AIAnalyzer from "../components/AIAnalyzer";

export default function TerminalPage() {
  const { bids, asks, openOrders, trades, sendOrder, cancelOrder } = useOrderBook();

  return (
    <div style={styles.page}>
      <div style={styles.statusBar}>
        <span style={styles.statusDot}>? WebSocket Live</span>
        <span style={{ color: "#848e9c" }}>BTC / USD · Price-Time Priority Matching Engine</span>
      </div>

      <main style={styles.grid}>
        <OrderForm onSubmit={sendOrder} />
        <OrderBook bids={bids} asks={asks} />
        <TradeTape trades={trades} />
      </main>

      <div style={{ marginTop: 16 }}>
        <OpenOrders orders={openOrders} onCancel={cancelOrder} />
        <AIAnalyzer bids={bids} asks={asks} trades={trades} />
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 53px)",
    background: "#0b0e11",
    color: "#eaecef",
    padding: "16px 24px 32px",
  },
  statusBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#141920",
    border: "1px solid #2b3139",
    borderRadius: 8,
    padding: "8px 14px",
    marginBottom: 16,
    fontSize: "0.8rem",
  },
  statusDot: {
    color: "#0ecb81",
    fontWeight: 600,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "minmax(260px, 320px) 1fr minmax(240px, 320px)",
    gap: 16,
    alignItems: "start",
  },
};
