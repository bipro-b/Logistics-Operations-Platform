import { useState } from "react";
import API from "../api/axios";

export default function AddLoad() {
  const [form, setForm] = useState({
    title: "", pickupLocation: "", deliveryLocation: "", payment: ""
  });
  const [msg, setMsg] = useState("");

  const submit = async () => {
    if (!form.title.trim()) { setMsg("error:Title is required."); return; }
    try {
      await API.post("/loads", form);
      setMsg("success:Load created successfully.");
      setForm({ title: "", pickupLocation: "", deliveryLocation: "", payment: "" });
    } catch {
      setMsg("error:Failed to create load.");
    }
    setTimeout(() => setMsg(""), 3000);
  };

  const isError   = msg.startsWith("error:");
  const isSuccess = msg.startsWith("success:");
  const msgText   = msg.replace(/^(error|success):/, "");

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-icon" style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}>◍</div>
        <div>
          <div className="panel-title">Create Load</div>
          <div className="panel-sub">Add new shipment order</div>
        </div>
      </div>
      <div className="panel-body">
        <input
          placeholder="Load Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <div className="form-row">
          <input
            placeholder="Pickup Location"
            value={form.pickupLocation}
            onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
          />
          <input
            placeholder="Delivery Location"
            value={form.deliveryLocation}
            onChange={(e) => setForm({ ...form, deliveryLocation: e.target.value })}
          />
        </div>
        <input
          placeholder="Payment Amount (৳)"
          value={form.payment}
          onChange={(e) => setForm({ ...form, payment: e.target.value })}
        />
        <button className="btn btn-primary" onClick={submit} style={{ alignSelf: 'flex-start' }}>
          + Create Load
        </button>
        {msg && (
          <div className={isError ? 'msg-error' : 'msg-success'}>{msgText}</div>
        )}
      </div>
    </div>
  );
}