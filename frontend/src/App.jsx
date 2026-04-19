import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Drivers from "./pages/Drivers";
import Loads from "./pages/Loads";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        {/* ── Sidebar ── */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <span className="logo-icon">⬡</span>
            <div>
              <div className="logo-title">NEXUS</div>
              <div className="logo-sub">Logistics OS</div>
            </div>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section-label">Main</div>
            <NavLink to="/"        className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <span className="nav-icon">◈</span> Dashboard
            </NavLink>
            <NavLink to="/drivers" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <span className="nav-icon">◉</span> Drivers
            </NavLink>
            <NavLink to="/loads"   className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
              <span className="nav-icon">◍</span> Loads
            </NavLink>
          </nav>

          <div className="sidebar-footer">
            <div className="system-status">
              <span className="status-dot"></span>
              <span>System Online</span>
            </div>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="main-content">
          <Routes>
            <Route path="/"        element={<Dashboard />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/loads"   element={<Loads />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;