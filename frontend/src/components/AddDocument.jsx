import { useState } from "react";
import API from "../api/axios";

export default function AddDocument() {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const saveDoc = async () => {
    if (!text.trim()) { setMsg("error:Document cannot be empty."); return; }
    setLoading(true);
    try {
      await API.post("/ai/document", { text });
      setMsg("success:Document saved to knowledge base.");
      setText("");
    } catch {
      setMsg("error:Error saving document.");
    } finally {
      setLoading(false);
      setTimeout(() => setMsg(""), 3000);
    }
  };

  const isError = msg.startsWith("error:");
  const msgText = msg.replace(/^(error|success):/, "");

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-icon" style={{ background: 'var(--blue-dim)', color: 'var(--blue)' }}>⬡</div>
        <div>
          <div className="panel-title">Add Document</div>
          <div className="panel-sub">Ingest data into RAG knowledge base</div>
        </div>
      </div>
      <div className="panel-body">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste logistics data, contracts, routes…"
          style={{ minHeight: 100 }}
        />
        <button
          className="btn btn-ghost"
          onClick={saveDoc}
          disabled={loading || !text.trim()}
          style={{ alignSelf: 'flex-start' }}
        >
          {loading ? "Saving…" : "⬆ Save to Knowledge Base"}
        </button>
        {msg && (
          <div className={isError ? 'msg-error' : 'msg-success'}>{msgText}</div>
        )}
      </div>
    </div>
  );
}