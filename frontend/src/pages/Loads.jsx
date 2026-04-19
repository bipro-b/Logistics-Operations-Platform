import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Loads() {
  const [loads, setLoads] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLoads = async () => {
    try {
      const res = await API.get("/loads");
      setLoads(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLoads(); }, []);

  const statusColor = (s) => {
    if (s === 'delivered') return 'badge-green';
    if (s === 'pending')   return 'badge-amber';
    if (s === 'cancelled') return 'badge-red';
    return 'badge-blue';
  };

  return (
    <div className="animate-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="page-label">Shipment Management</div>
          <h1 className="page-title">Loads</h1>
          <p className="page-sub">{loads.length} total loads</p>
        </div>
        <button className="btn btn-primary" onClick={fetchLoads}>↻ Refresh</button>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        {loading ? (
          <div className="table-empty">
            <div className="loading-pulse">Loading loads…</div>
          </div>
        ) : loads.length === 0 ? (
          <div className="table-empty">No loads found</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Pickup</th>
                <th>Delivery</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loads.map((l, i) => (
                <tr key={l._id} style={{ animationDelay: `${i * 40}ms` }} className="animate-in">
                  <td className="mono muted">{String(i + 1).padStart(2, '0')}-{l._id}</td>
                  <td style={{ fontWeight: 600 }}>{l.title}</td>
                  <td className="mono">{l.pickupLocation}</td>
                  <td className="mono">{l.deliveryLocation}</td>
                  <td className="mono" style={{ color: 'var(--green)' }}>
                    {l.payment ? `৳ ${l.payment}` : '—'}
                  </td>
                  <td><span className={`badge ${statusColor(l.status)}`}>{l.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}