import { useState } from "react";
import API from "../api/axios";

function inlineMd(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="ai-code">$1</code>');
}

function renderMarkdown(text) {
  if (!text) return "";
  const lines = text.split("\n");
  let html = "";
  let inList = false;

  for (const line of lines) {
    if (inList && !line.trim().startsWith("* ") && !line.trim().startsWith("- ")) {
      html += "</ul>";
      inList = false;
    }
    if      (line.startsWith("### ")) html += `<h4 class="ai-h">${line.slice(4)}</h4>`;
    else if (line.startsWith("## "))  html += `<h3 class="ai-h">${line.slice(3)}</h3>`;
    else if (line.startsWith("# "))   html += `<h2 class="ai-h">${line.slice(2)}</h2>`;
    else if (line.trim() === "---")   html += `<div class="ai-divider"></div>`;
    else if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
      if (!inList) { html += `<ul class="ai-list">`; inList = true; }
      html += `<li>${inlineMd(line.trim().slice(2))}</li>`;
    }
    else if (line.trim() !== "") html += `<p class="ai-p">${inlineMd(line)}</p>`;
  }
  if (inList) html += "</ul>";
  return html;
}

const STEPS = ["Locating load", "Analyzing drivers", "Scoring routes", "Assigning driver"];

export default function AgentPanel() {
  const [loadId, setLoadId] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  const runAgent = async () => {
    if (!loadId.trim()) return;
    setLoading(true);
    setResult("");
    setStep(0);

    // Animate through steps while waiting
    const interval = setInterval(() => {
      setStep((s) => (s < STEPS.length - 1 ? s + 1 : s));
    }, 700);

    try {
      const res = await API.post("/agent/dispatch", { loadId });
      setResult(res.data.result);
    } catch {
      setResult("Agent dispatch failed. Check the Load ID and try again.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  return (
    <div className="panel agent-glow">
      <div className="panel-header">
        <div className="panel-icon" style={{
          background: "linear-gradient(135deg, var(--accent-dim), var(--blue-dim))",
          color: "var(--accent)"
        }}>◈</div>
        <div style={{ flex: 1 }}>
          <div className="panel-title">Dispatch Agent</div>
          <div className="panel-sub">AI-driven driver assignment &amp; routing</div>
        </div>
        {loading && (
          <span className="badge badge-amber" style={{ animation: "pulse-glow 1.2s ease-in-out infinite" }}>
            ● Running
          </span>
        )}
      </div>

      <div className="panel-body">
        <div style={{ display: "flex", gap: 10 }}>
          <input
            value={loadId}
            placeholder="Paste Load ID  e.g. 69e461ae42ed…"
            onChange={(e) => setLoadId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && runAgent()}
            style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.8rem" }}
          />
          <button
            className="btn btn-primary"
            onClick={runAgent}
            disabled={loading || !loadId.trim()}
            style={{ whiteSpace: "nowrap", flexShrink: 0 }}
          >
            {loading ? "Dispatching…" : "▶ Run Agent"}
          </button>
        </div>

        {/* Step progress while loading */}
        {loading && (
          <div className="agent-steps">
            {STEPS.map((s, i) => (
              <div key={s} className={`agent-step ${i < step ? "done" : i === step ? "active" : "pending"}`}>
                <span className="step-dot"></span>
                <span className="step-label">{s}</span>
              </div>
            ))}
          </div>
        )}

        {/* Result */}
        {result && !loading && (
          <div className="ai-response-wrap" style={{ borderColor: "rgba(245,166,35,0.3)" }}>
            <div className="ai-response-header" style={{ background: "rgba(245,166,35,0.06)" }}>
              <span className="ai-dot"></span>
              <span className="ai-label">Dispatch Result</span>
              <span style={{
                marginLeft: "auto",
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: "0.68rem",
                color: "var(--accent)",
                background: "var(--accent-dim)",
                padding: "2px 8px",
                borderRadius: "100px",
                border: "1px solid rgba(245,166,35,0.25)"
              }}>
                agent complete
              </span>
            </div>
            <div
              className="ai-response-body"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(result) }}
            />
          </div>
        )}
      </div>
    </div>
  );
}