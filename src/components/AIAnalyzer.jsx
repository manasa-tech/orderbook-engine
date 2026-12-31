import { useState } from "react";

export default function AIAnalyzer({ bids = [], asks = [], trades = [] }) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symbol: "BTC/USD", use_ollama: false }),
      });
      if (!res.ok) throw new Error();
      setAnalysis(await res.json());
    } catch {
      const bidVol = bids.reduce((s, b) => s + (b.qty || 0), 0);
      const askVol = asks.reduce((s, a) => s + (a.qty || 0), 0);
      const total = bidVol + askVol || 1;
      const ratio = (bidVol - askVol) / total;
      const bias = ratio > 0.15 ? "BULLISH" : ratio < -0.15 ? "BEARISH" : "NEUTRAL";
      setAnalysis({
        source: "local-telemetry",
        metrics: {
          imbalance_ratio: ratio.toFixed(3),
          bias,
          bid_volume: bidVol,
          ask_volume: askVol,
          spread_ticks: 1,
        },
        narrative:
          bias === "BULLISH"
            ? "Buy-side depth dominates the immediate book. Watch for upside fills on market orders."
            : bias === "BEARISH"
            ? "Ask liquidity outweighs resting bids. Expect resistance near top ask levels."
            : "Order book depth is balanced across top levels.",
      });
    } finally {
      setLoading(false);
    }
  };

  const bias = analysis?.metrics?.bias || "NEUTRAL";
  const ratio = Number(analysis?.metrics?.imbalance_ratio ?? 0);
  const pct = Math.min(95, Math.max(5, Math.round((ratio + 1) * 50)));
  const biasColor = bias === "BULLISH" ? "#0ecb81" : bias === "BEARISH" ? "#f6465d" : "#e5a93c";

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <h3 style={{ margin: 0, fontSize: "0.92rem" }}>AI Market Analyzer</h3>
        <button onClick={runAnalysis} disabled={loading} style={styles.btn}>
          {loading ? "Analyzing..." : "Analyze Book"}
        </button>
      </div>

      <div style={{ marginTop: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", marginBottom: 6 }}>
          <span style={{ color: biasColor, fontWeight: 700 }}>{bias} SENTIMENT ({pct}%)</span>
          <span style={{ color: "#848e9c" }}>{analysis?.source || "ready"}</span>
        </div>
        <div style={styles.track}>
          <div style={{ ...styles.fill, width: `${pct}%`, background: `linear-gradient(90deg, ${biasColor}, #e5a93c)` }} />
        </div>
      </div>

      <div style={styles.statGrid}>
        <div style={styles.statBox}>Imbalance: <strong>{analysis?.metrics?.imbalance_ratio ?? "+0.000"}</strong></div>
        <div style={styles.statBox}>Spread Risk: <strong>Low</strong></div>
        <div style={styles.statBox}>Liquidity: <strong>{bids.length + asks.length > 6 ? "Dense" : "Thin"}</strong></div>
        <div style={styles.statBox}>Trades: <strong>{trades.length}</strong></div>
      </div>

      <p style={styles.narrative}>
        {analysis?.narrative || "Click Analyze Book to evaluate live order-book imbalance, spread risk, and execution conditions."}
      </p>
    </div>
  );
}

const styles = {
  panel: { background: "#141920", border: "1px solid #2b3139", borderRadius: 12, padding: 16 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  btn: { background: "#1c222b", color: "#eaecef", border: "1px solid #2b3139", borderRadius: 6, padding: "5px 12px", fontSize: "0.76rem", fontWeight: 600, cursor: "pointer" },
  track: { height: 7, background: "#0b0e11", borderRadius: 999, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 999, transition: "width 0.3s ease" },
  statGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 },
  statBox: { background: "#0b0e11", border: "1px solid #1e2329", borderRadius: 6, padding: "7px 10px", fontSize: "0.76rem", color: "#9aa4b2" },
  narrative: { margin: "12px 0 0", fontSize: "0.78rem", lineHeight: 1.5, color: "#b7bdc6" },
};
