import { useState } from "react";

export default function AIAnalyzer({ bids = [], asks = [], trades = [] }) {
  const [analysis, setAnalysis] = useState(null);
  const [useOllama, setUseOllama] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const runAnalysis = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:8000/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symbol: "BTC/USD", use_ollama: useOllama, model: "llama3.2" }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      // Fallback local telemetry calculation if backend endpoint isn't reached
      const bidVol = bids.reduce((s, b) => s + (b.qty || 0), 0);
      const askVol = asks.reduce((s, a) => s + (a.qty || 0), 0);
      const total = bidVol + askVol || 1;
      const ratio = (bidVol - askVol) / total;
      const bias = ratio > 0.15 ? "BULLISH" : ratio < -0.15 ? "BEARISH" : "NEUTRAL";
      setAnalysis({
        symbol: "BTC/USD",
        source: "local-fallback",
        metrics: {
          bid_volume: bidVol,
          ask_volume: askVol,
          imbalance_ratio: ratio.toFixed(3),
          bias,
          recent_trades: trades.length,
        },
        narrative:
          bias === "BULLISH"
            ? "Resting bids outweigh asks; watch for upside sweeps on market buys."
            : bias === "BEARISH"
            ? "Ask liquidity dominates the book; limit sells may cap bounces."
            : "Book depth is balanced across top levels.",
      });
      setError(`Backend unreachable (${err.message}); showing local snapshot.`);
    } finally {
      setLoading(false);
    }
  };

  const bias = analysis?.metrics?.bias || "NEUTRAL";
  const biasColor = bias === "BULLISH" ? "#0ecb81" : bias === "BEARISH" ? "#f6465d" : "#e5a93c";

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <div>
          <h3 style={{ margin: 0, fontSize: "0.95rem" }}>AI Market Analyzer</h3>
          <span style={{ color: "#848e9c", fontSize: "0.75rem" }}>
            Depth imbalance, spread risk &amp; execution notes
          </span>
        </div>
        <button onClick={runAnalysis} disabled={loading} style={styles.btn}>
          {loading ? "Analyzing..." : "Analyze Book"}
        </button>
      </div>

      <label style={styles.toggle}>
        <input
          type="checkbox"
          checked={useOllama}
          onChange={(e) => setUseOllama(e.target.checked)}
        />
        <span>Use local Ollama (llama3.2)</span>
      </label>

      {error && <div style={styles.warn}>{error}</div>}

      {analysis ? (
        <div style={styles.body}>
          <div style={styles.metaRow}>
            <span style={{ color: biasColor, fontWeight: 700 }}>{bias}</span>
            <span style={{ color: "#848e9c", fontSize: "0.75rem" }}>via {analysis.source}</span>
          </div>
          <p style={styles.narrative}>{analysis.narrative}</p>
          <div style={styles.grid}>
            <div>Bid Vol: <strong>{analysis.metrics.bid_volume}</strong></div>
            <div>Ask Vol: <strong>{analysis.metrics.ask_volume}</strong></div>
            <div>Imbalance: <strong>{analysis.metrics.imbalance_ratio}</strong></div>
            <div>Spread: <strong>{analysis.metrics.spread_ticks ?? "—"} ticks</strong></div>
          </div>
        </div>
      ) : (
        <div style={{ color: "#848e9c", fontSize: "0.82rem", marginTop: 10 }}>
          Click <strong>Analyze Book</strong> to inspect live order-book pressure.
        </div>
      )}
    </div>
  );
}

const styles = {
  panel: {
    background: "#141920",
    border: "1px solid #2b3139",
    borderRadius: 10,
    padding: 16,
    marginTop: 16,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  btn: {
    background: "#0ecb81",
    color: "#0b0e11",
    border: "none",
    borderRadius: 6,
    padding: "7px 14px",
    fontWeight: 700,
    fontSize: "0.82rem",
    cursor: "pointer",
  },
  toggle: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
    fontSize: "0.78rem",
    color: "#9aa4b2",
    cursor: "pointer",
  },
  warn: {
    marginTop: 8,
    fontSize: "0.75rem",
    color: "#e5a93c",
  },
  body: {
    marginTop: 12,
    background: "#0b0e11",
    border: "1px solid #1e2329",
    borderRadius: 8,
    padding: 12,
  },
  metaRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  narrative: {
    margin: "0 0 10px",
    fontSize: "0.84rem",
    lineHeight: 1.5,
    color: "#eaecef",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 6,
    fontSize: "0.78rem",
    color: "#9aa4b2",
  },
};
