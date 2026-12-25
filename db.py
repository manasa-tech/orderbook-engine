import asyncio
import asyncpg
from engine import Trade


class BatchedTradeWriter:
    def __init__(self, dsn: str, batch_size: int = 500, flush_interval: float = 0.25):
        self.dsn = dsn
        self.batch_size = batch_size
        self.flush_interval = flush_interval
        self.queue: asyncio.Queue[Trade] = asyncio.Queue()
        self.pool = None
        self._task = None

    async def start(self):
        self.pool = await asyncpg.create_pool(self.dsn)
        self._task = asyncio.create_task(self._worker())

    def enqueue(self, trades: list[Trade]):
        for t in trades:
            self.queue.put_nowait(t)

    async def _worker(self):
        batch = []
        while True:
            try:
                trade = await asyncio.wait_for(self.queue.get(), timeout=self.flush_interval)
                batch.append(trade)
                if len(batch) >= self.batch_size:
                    await self._flush(batch)
                    batch.clear()
            except asyncio.TimeoutError:
                if batch:
                    await self._flush(batch)
                    batch.clear()

    async def _flush(self, batch: list[Trade]):
        records = [
            (t.trade_id, t.price, t.qty, t.buy_order_id, t.sell_order_id, t.maker_side, t.timestamp)
            for t in batch
        ]
        async with self.pool.acquire() as conn:
            await conn.executemany(
                """
                INSERT INTO trades (trade_id, price, qty, buy_order_id, sell_order_id, maker_side, executed_at)
                VALUES ($1, $2, $3, $4, $5, $6, $7)
                ON CONFLICT (trade_id) DO NOTHING
                """,
                records,
            )
