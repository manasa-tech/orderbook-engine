import { useOrderBook } from "../hooks/useOrderBook";
import LiveChart from "../components/LiveChart";
import OrderBook from "../components/OrderBook";
import OrderForm from "../components/OrderForm";
import OpenOrders from "../components/OpenOrders";
import TradeTape from "../components/TradeTape";
import AIAnalyzer from "../components/AIAnalyzer";

export default function TerminalPage({ activeTab = "terminal", onSelectTab }) {
  const { bids, asks, openOrders, trades, sendOrder, cancelOrder } = useOrderBook();
  const lastPrice = trades.length ? trades[0].price / 100 : 98425.5;

  return (
    <div style={styles.page}>
      <div style={styles.statusBar}>
        <span style={{ color: "#0ecb81", fontWeight: 600 }}>WebSocket Connected (12ms)</span>
        <span style={{ color: "#848e9c" }}>BTC / USD | Price-Time Priority Matching Engine</span>
        <span style={{ color: "#b7bdc6" }}>
          Last Price: <strong style={{ color: "#0ecb81" }}>${lastPrice.toFixed(2)}</strong>
        </span>
      </div>

      {activeTab === "terminal" && (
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
      )}

      {activeTab === "orderbook" && (
        <div style={styles.singleCol}>
          <OrderBook bids={bids} asks={asks} />
          <OpenOrders orders={openOrders} onCancel={cancelOrder} />
        </div>
      )}

      {activeTab === "history" && <TradeTape trades={trades} />}

      {activeTab === "ai" && <AIAnalyzer bids={bids} asks={asks} trades={trades} />}

      {activeTab === "console" && (
        <div style={styles.consoleBox}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <strong>Developer Console - Live Engine Telemetry</strong>
            {onSelectTab && (
              <button type="button" onClick={() => onSelectTab("terminal")} style={styles.backBtn}>
                Back to Terminal
              </button>
            )}
          </div>
          <pre style={styles.pre}>
            {JSON.stringify(
              {
                bidLevels: bids.length,
                askLevels: asks.length,
                openOrders: openOrders.length,
                recentTrades: trades.slice(0, 5),
              },
              null,
              2
            )}
          </pre>
        </div>
      )}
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
  col: { display: "flex", flexDirection: "column", gap: 14 },
  singleCol: { display: "grid", gap: 14, maxWidth: 960 },
  consoleBox: {
    background: "#141920",
    border: "1px solid #2b3139",
    borderRadius: 12,
    padding: 16,
  },
  pre: {
    margin: 0,
    background: "#0b0e11",
    padding: 12,
    borderRadius: 8,
    fontSize: "0.78rem",
    overflowX: "auto",
    color: "#0ecb81",
  },
  backBtn: {
    background: "#1e2329",
    color: "#eaecef",
    border: "1px solid #2b3139",
    borderRadius: 6,
    padding: "5px 10px",
    cursor: "pointer",
    fontSize: "0.78rem",
  },
};
