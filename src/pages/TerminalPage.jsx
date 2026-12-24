import { useOrderBook } from "../hooks/useOrderBook";
import OrderBook from "../components/OrderBook";
import OrderForm from "../components/OrderForm";
import OpenOrders from "../components/OpenOrders";
import TradeTape from "../components/TradeTape";

export default function TerminalPage() {
  const { bids, asks, trades, sendOrder, cancelOrder } = useOrderBook();
  return (
    <main style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, padding: 24 }}>
      <div>
        <OrderBook bids={bids} asks={asks} />
        <OrderForm onSubmit={sendOrder} />
        <OpenOrders orders={[]} onCancel={cancelOrder} />
      </div>
      <TradeTape trades={trades} />
    </main>
  );
}
