import { useState } from "react";
import API from "../api/axios";

export default function AddDriver() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [msg, setMsg] = useState("");

  const submit = async () => {
    if (!form.name.trim()) { setMsg("error:Name is required."); return; }
    try {
      await API.post("/drivers", { ...form, status: "active" });
      setMsg("success:Driver added successfully.");
      setForm({ name: "", email: "", phone: "" });
    } catch {
      setMsg("error:Failed to add driver.");
    }
    setTimeout(() => setMsg(""), 3000);
  };

  const isError   = msg.startsWith("error:");
  const isSuccess = msg.startsWith("success:");
  const msgText   = msg.replace(/^(error|success):/, "");

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-icon" style={{ background: 'var(--green-dim)', color: 'var(--green)' }}>◉</div>
        <div>
          <div className="panel-title">Add Driver</div>
          <div className="panel-sub">Register new fleet member</div>
        </div>
      </div>
      <div className="panel-body">
        <input
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <button className="btn btn-primary" onClick={submit} style={{ alignSelf: 'flex-start' }}>
          + Add Driver
        </button>
        {msg && (
          <div className={isError ? 'msg-error' : 'msg-success'}>{msgText}</div>
        )}
      </div>
    </div>
  );
}