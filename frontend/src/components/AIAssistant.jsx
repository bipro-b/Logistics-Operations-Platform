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

export default function AIAssistant() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse("");
    try {
      const res = await API.post("/ai/ask", { prompt });
      setResponse(res.data.response);
    } catch {
      setResponse("Error reaching AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-icon" style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}>✦</div>
        <div>
          <div className="panel-title">AI Assistant</div>
          <div className="panel-sub">Ask anything about operations</div>
        </div>
      </div>
      <div className="panel-body">
        <textarea
          value={prompt}
          placeholder="e.g. Which driver performed best this week?"
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.ctrlKey && e.key === 'Enter' && handleAsk()}
          style={{ minHeight: 80 }}
        />
        <button
          className="btn btn-primary"
          onClick={handleAsk}
          disabled={loading || !prompt.trim()}
          style={{ alignSelf: 'flex-start' }}
        >
          {loading ? "Thinking…" : "▶ Ask AI"}
        </button>

        {loading && (
          <div className="ai-response-wrap">
            <div className="ai-response-header">
              <span className="ai-dot"></span>
              <span className="ai-label">AI Assistant</span>
              <span style={{ marginLeft: 'auto', fontFamily: "'JetBrains Mono',monospace", fontSize: '0.72rem', color: 'var(--accent)' }}>
                thinking…
              </span>
            </div>
            <div className="ai-response-body">
              <div className="ai-shimmer-line" style={{ width: '68%' }}></div>
              <div className="ai-shimmer-line" style={{ width: '45%' }}></div>
              <div className="ai-shimmer-line" style={{ width: '80%' }}></div>
            </div>
          </div>
        )}

        {response && !loading && (
          <div className="ai-response-wrap">
            <div className="ai-response-header">
              <span className="ai-dot"></span>
              <span className="ai-label">AI Assistant</span>
            </div>
            <div
              className="ai-response-body"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(response) }}
            />
          </div>
        )}
      </div>
    </div>
  );
}