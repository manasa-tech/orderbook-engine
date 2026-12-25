import random
from engine import MatchingEngine
from reference import ReferenceEngine


def run_fuzz_test(sequences=100, ops_per_seq=200):
    for s in range(sequences):
        rng = random.Random(s)
        fast = MatchingEngine()
        ref = ReferenceEngine()
        active_ids = []

        for i in range(1, ops_per_seq + 1):
            action = rng.choices(["LIMIT", "MARKET", "CANCEL"], weights=[0.6, 0.25, 0.15])[0]
            if action == "CANCEL" and active_ids:
                oid = rng.choice(active_ids)
                assert fast.cancel_order(oid) == ref.cancel_order(oid), f"Cancel mismatch seq {s} op {i}"
            else:
                side = rng.choice(["BUY", "SELL"])
                price = rng.randint(95, 105)
                qty = rng.randint(1, 20)
                otype = "MARKET" if action == "MARKET" else "LIMIT"
                t_fast = [(t.price, t.qty, t.buy_order_id, t.sell_order_id) for t in fast.process_order(i, side, otype, price, qty)]
                t_ref = [(t.price, t.qty, t.buy_order_id, t.sell_order_id) for t in ref.process_order(i, side, otype, price, qty)]
                assert t_fast == t_ref, f"Trade mismatch at seq {s} op {i}"
                if otype == "LIMIT":
                    active_ids.append(i)

    print(f"PASSED: {sequences} sequences x {ops_per_seq} ops matched identically.")


if __name__ == "__main__":
    run_fuzz_test()
