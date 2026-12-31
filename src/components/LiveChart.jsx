import { useMemo, useState } from "react";

const TIMEFRAMES = ["1m", "5m", "15m", "1h"];

export default function LiveChart({ lastPrice = 98425.5 }) {
  const [tf, setTf] = useState("1m");

  const candles = useMemo(() => {
    const base = [
      [98280, 98320, 98250, 98310, 18],
      [98310, 98340, 98270, 98290, 22],
      [98290, 98300, 98220, 98240, 30],
      [98240, 98280, 98210, 98265, 16],
      [98265, 98310, 98255, 98300, 20],
      [98300, 98360, 98290, 98350, 32],
      [98350, 98375, 98320, 98335, 19],
      [98335, 98390, 98330, 98380, 28],
      [98380, 98410, 98360, 98395, 25],
      [98395, 98420, 98370, 98375, 21],
      [98375, 98430, 98365, 98420, 35],
      [98420, 98460, 98405, 98445, 42],
      [98445, 98480, 98420, 98435, 27],
      [98435, 98470, 98410, 98460, 31],
      [98460, 98495, 98445, 98485, 38],
      [98485, 98510, 98450, 98465, 24],
      [98465, 98490, 98420, 98430, 29],
      [98430, 98460, 98405, 98445, 22],
      [98445, 98475, 98415, lastPrice, 34],
    ];
    return base.map(([o, h, l, c, v]) => ({ o, h, l, c, v }));
  }, [lastPrice]);

  const maxP = Math.max(...candles.map((c) => c.h)) + 15;
  const minP = Math.min(...candles.map((c) => c.l)) - 15;
  const range = maxP - minP || 1;
  const toY = (p) => 165 - ((p - minP) / range) * 140;

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <div>
          <span style={styles.title}>BTC/USD Live Chart · {tf} · Powered by MiniEngine</span>
          <div style={styles.priceRow}>
            <span style={styles.last}>Last: ${Number(lastPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span style={styles.gain}>+2.45%</span>
          </div>
        </div>
        <div style={styles.tfRow}>
          {TIMEFRAMES.map((t) => (
            <button
              key={t}
              onClick={() => setTf(t)}
              style={{
                ...styles.tfBtn,
                background: tf === t ? "#2b3139" : "transparent",
                color: tf === t ? "#eaecef" : "#848e9c",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 460 210" style={{ width: "100%", height: 210, display: "block" }}>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="0" y1={30 + i * 45} x2="460" y2={30 + i * 45} stroke="#1c222b" strokeWidth="1" />
        ))}
        {candles.map((c, i) => {
          const x = 14 + i * 23;
          const isUp = c.c >= c.o;
          const color = isUp ? "#0ecb81" : "#f6465d";
          const yHigh = toY(c.h);
          const yLow = toY(c.l);
          const yTop = toY(Math.max(c.o, c.c));
          const yBot = toY(Math.min(c.o, c.c));
          const h = Math.max(3, yBot - yTop);
          const volH = Math.min(28, c.v * 0.65);
          return (
            <g key={i}>
              <line x1={x} y1={yHigh} x2={x} y2={yLow} stroke={color} strokeWidth="1.5" />
              <rect x={x - 5} y={yTop} width="10" height={h} fill={color} rx="1" />
              <rect x={x - 4} y={208 - volH} width="8" height={volH} fill={color} opacity="0.32" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const styles = {
  panel: {
    background: "#141920",
    border: "1px solid #2b3139",
    borderRadius: 12,
    padding: 16,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 8,
  },
  title: { color: "#eaecef", fontWeight: 600, fontSize: "0.84rem" },
  priceRow: { display: "flex", gap: 10, alignItems: "center", marginTop: 4 },
  last: { color: "#eaecef", fontWeight: 700, fontSize: "0.95rem" },
  gain: { color: "#0ecb81", fontSize: "0.78rem", fontWeight: 600 },
  tfRow: { display: "flex", gap: 4 },
  tfBtn: {
    border: "1px solid #2b3139",
    borderRadius: 4,
    padding: "3px 8px",
    fontSize: "0.72rem",
    cursor: "pointer",
  },
};
