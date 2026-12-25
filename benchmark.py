import random
import time
from engine import MatchingEngine


def run_benchmark(n_orders: int = 200_000):
    rng = random.Random(42)
    orders = [
        (
            i,
            rng.choice(["BUY", "SELL"]),
            "LIMIT" if rng.random() < 0.85 else "MARKET",
            rng.randint(9900, 10100),
            rng.randint(1, 100),
        )
        for i in range(1, n_orders + 1)
    ]

    engine = MatchingEngine()
    start = time.perf_counter()
    trade_count = 0
    for oid, side, otype, price, qty in orders:
        trade_count += len(engine.process_order(oid, side, otype, price, qty))
    elapsed = time.perf_counter() - start

    print(f"Processed {n_orders:,} orders ({trade_count:,} trades) in {elapsed:.3f}s")
    print(f"Throughput: {n_orders / elapsed:,.0f} orders/sec")


if __name__ == "__main__":
    run_benchmark()
