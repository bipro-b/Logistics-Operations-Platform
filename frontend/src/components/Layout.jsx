import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Truck, PackagePlus } from "lucide-react";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const nav = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Drivers", path: "/drivers", icon: <Users size={20} /> },
    { name: "Loads", path: "/loads", icon: <Truck size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:flex flex-col">
        <h1 className="text-xl font-bold mb-10 text-blue-400">Logistics AI Core</h1>
        <nav className="space-y-2 flex-grow">
          {nav.map((item) => (
            <Link key={item.path} to={item.path} className={`flex items-center gap-3 p-3 rounded-lg transition ${pathname === item.path ? 'bg-blue-600' : 'hover:bg-slate-800'}`}>
              {item.icon} {item.name}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}