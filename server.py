import asyncio
import json
import os
import random
import urllib.request
from dataclasses import asdict
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from auth import create_token, hash_password, verify_password
from engine import MatchingEngine

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = MatchingEngine()
clients: set[WebSocket] = set()
users: dict[str, str] = {}
order_counter = 0


class AuthRequest(BaseModel):
    email: str
    password: str


class AIAnalyzerRequest(BaseModel):
    symbol: str = "BTC/USD"
    use_ollama: bool = False
    model: str = "llama3.2"


@app.post("/register")
def register(req: AuthRequest):
    if req.email in users:
        return {"error": "Email already registered"}
    users[req.email] = hash_password(req.password)
    return {"token": create_token(req.email)}


@app.post("/login")
def login(req: AuthRequest):
    stored = users.get(req.email)
    if not stored or not verify_password(req.password, stored):
        return {"error": "Invalid credentials"}
    return {"token": create_token(req.email)}


async def broadcast(payload: dict):
    dead = []
    for ws in list(clients):
        try:
            await ws.send_json(payload)
        except Exception:
            dead.append(ws)
    for ws in dead:
        clients.discard(ws)


async def submit_and_broadcast(side: str, order_type: str, price: int, qty: int):
    global order_counter
    order_counter += 1
    trades = engine.process_order(order_counter, side, order_type, price, qty)
    await broadcast({
        "type": "update",
        "snapshot": engine.get_snapshot(depth=10),
        "open_orders": engine.get_open_orders(),
        "trades": [asdict(t) for t in trades],
    })


@app.websocket("/ws")
async def websocket_endpoint(ws: WebSocket):
    await ws.accept()
    clients.add(ws)
    await ws.send_json({
        "type": "update",
        "snapshot": engine.get_snapshot(10),
        "open_orders": engine.get_open_orders(),
        "trades": [],
    })
    try:
        while True:
            data = await ws.receive_json()
            if data["action"] == "order":
                await submit_and_broadcast(
                    data["side"], data["order_type"], int(data["price"]), int(data["qty"])
                )
            elif data["action"] == "cancel":
                engine.cancel_order(int(data["order_id"]))
                await broadcast({
                    "type": "update",
                    "snapshot": engine.get_snapshot(10),
                    "open_orders": engine.get_open_orders(),
                    "trades": [],
                })
    except WebSocketDisconnect:
        clients.discard(ws)


def _compute_book_metrics() -> dict:
    snap = engine.get_snapshot(depth=10)
    bids = snap.get("bids", [])
    asks = snap.get("asks", [])
    open_orders = engine.get_open_orders(limit=50)

    bid_vol = sum(b["qty"] for b in bids)
    ask_vol = sum(a["qty"] for a in asks)
    total_vol = bid_vol + ask_vol
    imbalance = (bid_vol - ask_vol) / total_vol if total_vol else 0.0

    best_bid = bids[0]["price"] if bids else None
    best_ask = asks[0]["price"] if asks else None
    spread_ticks = (best_ask - best_bid) if (best_bid is not None and best_ask is not None) else None

    if imbalance > 0.15:
        bias = "BULLISH"
        signal = "Buy-side depth dominates; limit bids are absorbing incoming asks."
    elif imbalance < -0.15:
        bias = "BEARISH"
        signal = "Sell-side pressure dominates; ask liquidity outweighs resting bids."
    else:
        bias = "NEUTRAL"
        signal = "Order book is balanced; watch for breakout fills on market orders."

    return {
        "best_bid": best_bid,
        "best_ask": best_ask,
        "spread_ticks": spread_ticks,
        "bid_volume": bid_vol,
        "ask_volume": ask_vol,
        "imbalance_ratio": round(imbalance, 3),
        "open_orders_count": len(open_orders),
        "bias": bias,
        "summary": signal,
    }


def _query_ollama(metrics: dict, model: str) -> str | None:
    url = os.getenv("OLLAMA_URL", "http://localhost:11434/api/generate")
    prompt = (
        "You are a concise trading microstructure analyst. Given these order book metrics, "
        "write 2 short sentences explaining liquidity, spread risk, and execution caution. "
        f"Metrics: {json.dumps(metrics)}"
    )
    payload = json.dumps({"model": model, "prompt": prompt, "stream": False}).encode("utf-8")
    req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=4) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return data.get("response", "").strip() or None
    except Exception:
        return None


@app.post("/ai/analyze")
def ai_analyze(req: AIAnalyzerRequest):
    metrics = _compute_book_metrics()
    ollama_note = _query_ollama(metrics, req.model) if req.use_ollama else None
    return {
        "symbol": req.symbol,
        "source": "ollama" if ollama_note else "heuristic-engine",
        "metrics": metrics,
        "narrative": ollama_note or metrics["summary"],
    }


@app.on_event("startup")
async def start_simulator():
    async def sim_loop():
        mid = 10000
        while True:
            try:
                if clients:
                    side = random.choice(["BUY", "SELL"])
                    otype = random.choices(["LIMIT", "MARKET"], weights=[0.85, 0.15])[0]
                    price = max(1, mid + random.randint(-15, 15))
                    qty = random.randint(1, 50)
                    await submit_and_broadcast(side, otype, price, qty)
            except Exception as exc:
                print(f"[sim_loop error] {exc!r}")
            await asyncio.sleep(0.15)
    asyncio.create_task(sim_loop())

@app.get("/")
def health():
    return {"status": "ok", "service": "orderbook-engine"}
