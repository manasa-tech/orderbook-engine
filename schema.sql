CREATE TABLE IF NOT EXISTS users (
    id            SERIAL PRIMARY KEY,
    email         TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at    DOUBLE PRECISION NOT NULL
);

CREATE TABLE IF NOT EXISTS trades (
    trade_id      BIGINT PRIMARY KEY,
    price         INTEGER NOT NULL,
    qty           INTEGER NOT NULL,
    buy_order_id  BIGINT NOT NULL,
    sell_order_id BIGINT NOT NULL,
    maker_side    VARCHAR(4) NOT NULL,
    executed_at   DOUBLE PRECISION NOT NULL
);
