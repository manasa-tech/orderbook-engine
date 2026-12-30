import heapq
import time
from collections import defaultdict
from dataclasses import dataclass
from typing import Dict, List, Tuple


@dataclass
class Order:
    order_id: int
    side: str
    order_type: str
    price: int
    qty: int
    seq: int
    cancelled: bool = False


@dataclass
class Trade:
    trade_id: int
    price: int
    qty: int
    buy_order_id: int
    sell_order_id: int
    maker_side: str
    timestamp: float


class MatchingEngine:
    def __init__(self):
        self.bids: List[Tuple[int, int, Order]] = []
        self.asks: List[Tuple[int, int, Order]] = []
        self.orders: Dict[int, Order] = {}
        self.seq = 0
        self.trade_seq = 0

    def _next_seq(self) -> int:
        self.seq += 1
        return self.seq

    def _next_trade_id(self) -> int:
        self.trade_seq += 1
        return self.trade_seq

    def cancel_order(self, order_id: int) -> bool:
        order = self.orders.get(order_id)
        if order and not order.cancelled and order.qty > 0:
            order.cancelled = True
            return True
        return False

    def _clean_top(self, heap: list):
        while heap and (heap[0][2].cancelled or heap[0][2].qty <= 0):
            heapq.heappop(heap)

    def process_order(
        self, order_id: int, side: str, order_type: str, price: int, qty: int
    ) -> List[Trade]:
        order = Order(
            order_id=order_id,
            side=side,
            order_type=order_type,
            price=price,
            qty=qty,
            seq=self._next_seq(),
        )
        trades: List[Trade] = []

        if side == "BUY":
            while order.qty > 0:
                self._clean_top(self.asks)
                if not self.asks:
                    break
                best_ask_price, _, maker = self.asks[0]
                if order_type == "LIMIT" and order.price < best_ask_price:
                    break
                fill_qty = min(order.qty, maker.qty)
                order.qty -= fill_qty
                maker.qty -= fill_qty
                trades.append(Trade(
                    trade_id=self._next_trade_id(),
                    price=maker.price,
                    qty=fill_qty,
                    buy_order_id=order.order_id,
                    sell_order_id=maker.order_id,
                    maker_side="SELL",
                    timestamp=time.time(),
                ))
                if maker.qty == 0:
                    heapq.heappop(self.asks)
            if order_type == "LIMIT" and order.qty > 0:
                heapq.heappush(self.bids, (-order.price, order.seq, order))
                self.orders[order.order_id] = order
        else:
            while order.qty > 0:
                self._clean_top(self.bids)
                if not self.bids:
                    break
                neg_best_bid_price, _, maker = self.bids[0]
                best_bid_price = -neg_best_bid_price
                if order_type == "LIMIT" and order.price > best_bid_price:
                    break
                fill_qty = min(order.qty, maker.qty)
                order.qty -= fill_qty
                maker.qty -= fill_qty
                trades.append(Trade(
                    trade_id=self._next_trade_id(),
                    price=maker.price,
                    qty=fill_qty,
                    buy_order_id=maker.order_id,
                    sell_order_id=order.order_id,
                    maker_side="BUY",
                    timestamp=time.time(),
                ))
                if maker.qty == 0:
                    heapq.heappop(self.bids)
            if order_type == "LIMIT" and order.qty > 0:
                heapq.heappush(self.asks, (order.price, order.seq, order))
                self.orders[order.order_id] = order

        return trades

    def get_snapshot(self, depth: int = 10) -> dict:
        bid_levels = defaultdict(int)
        for _, _, o in self.bids:
            if not o.cancelled and o.qty > 0:
                bid_levels[o.price] += o.qty

        ask_levels = defaultdict(int)
        for _, _, o in self.asks:
            if not o.cancelled and o.qty > 0:
                ask_levels[o.price] += o.qty

        sorted_bids = sorted(bid_levels.items(), key=lambda x: -x[0])[:depth]
        sorted_asks = sorted(ask_levels.items(), key=lambda x: x[0])[:depth]
        return {
            "bids": [{"price": p, "qty": q} for p, q in sorted_bids],
            "asks": [{"price": p, "qty": q} for p, q in sorted_asks],
        }

    def get_open_orders(self, limit: int = 50) -> list[dict]:
        open_orders = [
            {
                "order_id": o.order_id,
                "side": o.side,
                "order_type": o.order_type,
                "price": o.price,
                "qty": o.qty,
            }
            for o in self.orders.values()
            if not o.cancelled and o.qty > 0 and o.order_type == "LIMIT"
        ]
        return open_orders[-limit:]
