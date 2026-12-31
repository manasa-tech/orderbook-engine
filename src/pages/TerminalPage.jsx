import { useOrderBook } from "../hooks/useOrderBook";
import LiveChart from "../components/LiveChart";
import OrderBook from "../components/OrderBook";
import OrderForm from "../components/OrderForm";
import OpenOrders from "../components/OpenOrders";
import TradeTape from "../components/TradeTape";
import AIAnalyzer from "../components/AIAnalyzer";

export default function TerminalPage() {
  const { bids, asks, openOrders, trades, sendOrder, cancelOrder } = useOrderBook();
  const lastPrice = trades.length ? trades[0].price / 100 : 98425.5;

  return (
    <div style={styles.page}>
      <div style={styles.statusBar}>
        <span style={{ color: "#0ecb81", fontWeight: 600 }}>? WebSocket Connected</span>
        <span style={{ color: "#848e9c" }}>BTC / USD · Price-Time Priority Matching Engine</span>
        <span style={{ color: "#b7bdc6" }}>Last Price: <strong style={{ color: "#0ecb81" }}>${lastPrice.toFixed(2)}</strong></span>
      </div>

      <main style={styles.grid}>
        <div style={styles.col}>
          <LiveChart lastPrice={lastPrice} />
          <OrderForm onSubmit={sendOrder} />
        </div>

        <div style={styles.col}>
          <OrderBook bids={bids} asks={asks} />
          <OpenOrders orders={openOrders} onCancel={cancelOrder} />
        </div>

        <div style={styles.col}>
          <TradeTape trades={trades} />
          <AIAnalyzer bids={bids} asks={asks} trades={trades} />
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 54px)",
    background: "#0b0e11",
    color: "#eaecef",
    padding: "14px 20px 28px",
  },
  statusBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
    background: "#141920",
    border: "1px solid #1e2329",
    borderRadius: 8,
    padding: "8px 14px",
    marginBottom: 14,
    fontSize: "0.78rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "minmax(300px, 1.15fr) minmax(300px, 1.25fr) minmax(260px, 0.95fr)",
    gap: 14,
    alignItems: "start",
  },
  col: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
};
