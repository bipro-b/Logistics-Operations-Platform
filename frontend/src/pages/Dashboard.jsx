import AddDocument from "../components/AddDocument";
import AddDriver from "../components/AddDriver";
import AddLoad from "../components/AddLoad";
import AgentPanel from "../components/AgentPanel";
import AIAssistant from "../components/AIAssistant";
import RAGChat from "../components/RAGChat";

export default function Dashboard() {
  return (
    <div className="animate-in">
      {/* Header */}
      <div className="page-header">
        <div className="page-label">Control Center</div>
        <h1 className="page-title">Logistics Dashboard</h1>
        <p className="page-sub">AI-powered operations management &amp; dispatch</p>
      </div>

      {/* Stat Row */}
      <div className="grid-3" style={{ marginBottom: 32 }}>
        <StatCard icon="◉" label="Active Drivers" value="—" color="green" />
        <StatCard icon="◍" label="Open Loads"     value="—" color="amber" />
        <StatCard icon="◈" label="AI Queries Today" value="—" color="blue" />
      </div>

      {/* AI Row */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        <AIAssistant />
        <RAGChat />
      </div>

      {/* Agent */}
      <div style={{ marginBottom: 20 }}>
        <AgentPanel />
      </div>

      {/* Add Forms */}
      <div className="grid-3">
        <AddDriver />
        <AddLoad />
        <AddDocument />
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  const colors = {
    green: { bg: 'var(--green-dim)', text: 'var(--green)', border: 'rgba(34,197,94,0.2)' },
    amber: { bg: 'var(--accent-dim)', text: 'var(--accent)', border: 'rgba(245,166,35,0.2)' },
    blue:  { bg: 'var(--blue-dim)',   text: 'var(--blue)',   border: 'rgba(59,130,246,0.2)' },
  };
  const c = colors[color];
  return (
    <div className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{
        width: 44, height: 44, borderRadius: 10,
        background: c.bg, border: `1px solid ${c.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.2rem', color: c.text,
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.5rem', fontWeight: 700, color: c.text }}>
          {value}
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {label}
        </div>
      </div>
    </div>
  );
}