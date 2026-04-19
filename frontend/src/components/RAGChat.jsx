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

export default function RAGChat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer("");
    try {
      const res = await API.post("/ai/rag", { question });
      setAnswer(res.data.answer);
    } catch {
      setAnswer("Error reaching RAG service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-icon" style={{ background: 'var(--blue-dim)', color: 'var(--blue)' }}>⬡</div>
        <div>
          <div className="panel-title">RAG Chat</div>
          <div className="panel-sub">Query your documents with AI</div>
        </div>
      </div>
      <div className="panel-body">
        <input
          value={question}
          placeholder="Ask about your logistics data…"
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask()}
        />
        <button
          className="btn btn-ghost"
          onClick={ask}
          disabled={loading || !question.trim()}
          style={{ alignSelf: "flex-start" }}
        >
          {loading ? "Searching…" : "⬡ Query Docs"}
        </button>

        {loading && (
          <div className="ai-response-wrap">
            <div className="ai-response-header">
              <span className="ai-dot" style={{ background: "var(--blue)" }}></span>
              <span className="ai-label">RAG Search</span>
              <span style={{ marginLeft: "auto", fontFamily: "'JetBrains Mono',monospace", fontSize: "0.72rem", color: "var(--blue)" }}>
                scanning docs…
              </span>
            </div>
            <div className="ai-response-body">
              <div className="ai-shimmer-line" style={{ width: "75%" }}></div>
              <div className="ai-shimmer-line" style={{ width: "55%" }}></div>
              <div className="ai-shimmer-line" style={{ width: "88%" }}></div>
            </div>
          </div>
        )}

        {answer && !loading && (
          <div className="ai-response-wrap" style={{ borderColor: "rgba(59,130,246,0.25)" }}>
            <div className="ai-response-header">
              <span className="ai-dot" style={{ background: "var(--blue)", boxShadow: "0 0 0 0 rgba(59,130,246,0.4)" }}></span>
              <span className="ai-label">RAG Result</span>
              <span style={{
                marginLeft: "auto",
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: "0.68rem",
                color: "var(--blue)",
                background: "var(--blue-dim)",
                padding: "2px 8px",
                borderRadius: "100px",
                border: "1px solid rgba(59,130,246,0.2)"
              }}>
                from knowledge base
              </span>
            </div>
            <div
              className="ai-response-body"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(answer) }}
            />
          </div>
        )}
      </div>
    </div>
  );
}