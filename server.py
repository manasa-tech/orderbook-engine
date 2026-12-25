import asyncio
import random
from dataclasses import asdict
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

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
    email: EmailStr
    password: str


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
    dead = set()
    for ws in clients:
        try:
            await ws.send_json(payload)
        except Exception:
            dead.add(ws)
    clients.difference_update(dead)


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


@app.on_event("startup")
async def start_simulator():
    async def sim_loop():
        mid = 10000
        while True:
            if clients:
                side = random.choice(["BUY", "SELL"])
                otype = random.choices(["LIMIT", "MARKET"], weights=[0.85, 0.15])[0]
                price = max(1, mid + random.randint(-15, 15))
                qty = random.randint(1, 50)
                await submit_and_broadcast(side, otype, price, qty)
            await asyncio.sleep(0.15)
    asyncio.create_task(sim_loop())
