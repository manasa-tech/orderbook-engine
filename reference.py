from typing import List
from engine import Order, Trade


class ReferenceEngine:
    def __init__(self):
        self.bids: List[Order] = []
        self.asks: List[Order] = []
        self.seq = 0
        self.trade_seq = 0

    def cancel_order(self, order_id: int) -> bool:
        for book in (self.bids, self.asks):
            for o in book:
                if o.order_id == order_id and not o.cancelled and o.qty > 0:
                    o.cancelled = True
                    book.remove(o)
                    return True
        return False

    def process_order(self, order_id: int, side: str, order_type: str, price: int, qty: int) -> List[Trade]:
        self.seq += 1
        order = Order(order_id, side, order_type, price, qty, self.seq)
        trades = []

        if side == "BUY":
            self.asks.sort(key=lambda o: (o.price, o.seq))
            while order.qty > 0 and self.asks:
                maker = self.asks[0]
                if order_type == "LIMIT" and order.price < maker.price:
                    break
                fill = min(order.qty, maker.qty)
                order.qty -= fill
                maker.qty -= fill
                self.trade_seq += 1
                trades.append(Trade(self.trade_seq, maker.price, fill, order.order_id, maker.order_id, "SELL", 0.0))
                if maker.qty == 0:
                    self.asks.pop(0)
            if order_type == "LIMIT" and order.qty > 0:
                self.bids.append(order)
        else:
            self.bids.sort(key=lambda o: (-o.price, o.seq))
            while order.qty > 0 and self.bids:
                maker = self.bids[0]
                if order_type == "LIMIT" and order.price > maker.price:
                    break
                fill = min(order.qty, maker.qty)
                order.qty -= fill
                maker.qty -= fill
                self.trade_seq += 1
                trades.append(Trade(self.trade_seq, maker.price, fill, maker.order_id, order.order_id, "BUY", 0.0))
                if maker.qty == 0:
                    self.bids.pop(0)
            if order_type == "LIMIT" and order.qty > 0:
                self.asks.append(order)

        return trades
