import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDrivers = async () => {
    try {
      const res = await API.get("/drivers");
      setDrivers(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDrivers(); }, []);

  const statusColor = (s) => {
    if (s === 'active')   return 'badge-green';
    if (s === 'inactive') return 'badge-red';
    return 'badge-amber';
  };

  return (
    <div className="animate-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="page-label">Fleet Management</div>
          <h1 className="page-title">Drivers</h1>
          <p className="page-sub">{drivers.length} registered drivers</p>
        </div>
        <button className="btn btn-primary" onClick={fetchDrivers}>↻ Refresh</button>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        {loading ? (
          <div className="table-empty">
            <div className="loading-pulse">Loading drivers…</div>
          </div>
        ) : drivers.length === 0 ? (
          <div className="table-empty">No drivers found</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Rating</th>
                <th>Exp</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {drivers.map((d, i) => (
                <tr key={d._id} style={{ animationDelay: `${i * 40}ms` }} className="animate-in">
                  <td className="mono muted">{String(i + 1).padStart(2, '0')}</td>
                  <td style={{ fontWeight: 600 }}>{d.name}</td>
                  <td className="mono muted">{d.email || '—'}</td>
                  <td className="mono">{d.phone || '—'}</td>
                  <td className="mono">{d.location || '—'}</td>
                  <td className="mono">⭐ {d.rating}</td>
                  <td className="mono">{d.experience} yrs</td>
                  <td className="mono muted" style={{ fontSize: '12px' }}>
                    {new Date(d.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <span className={`badge ${statusColor(d.status)}`}>{d.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}