import { useEffect, useRef, useState } from "react";

export function useOrderBook(url = "ws://localhost:8000/ws") {
  const wsRef = useRef(null);
  const [bids, setBids] = useState([]);
  const [asks, setAsks] = useState([]);
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    const ws = new WebSocket(url);
    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      if (msg.type === "update") {
        setBids(msg.snapshot.bids || []);
        setAsks([...(msg.snapshot.asks || [])].reverse());
        if (msg.trades?.length) {
          setTrades((prev) => [...msg.trades.reverse(), ...prev].slice(0, 25));
        }
      }
    };
    wsRef.current = ws;
    return () => ws.close();
  }, [url]);

  const sendOrder = (order) => wsRef.current?.send(JSON.stringify({ action: "order", ...order }));
  const cancelOrder = (orderId) => wsRef.current?.send(JSON.stringify({ action: "cancel", order_id: orderId }));

  return { bids, asks, trades, sendOrder, cancelOrder };
}
