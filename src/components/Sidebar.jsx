import { LayoutDashboard, FolderOpen, Tag } from "lucide-react";
import { useAdmin } from "../context/AdminContext";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "categories", label: "Categories", icon: Tag },
];

export default function Sidebar({ page, setPage }) {
  const { projects, categories } = useAdmin();

  const badge = { projects: projects.length, categories: categories.length };

  return (
    <aside className="w-56 shrink-0 bg-[#0f0f0d] text-white flex flex-col h-screen sticky top-0">
      {/* Brand */}
      <div className="px-5 py-7 border-b border-white/10">
        <p className="text-[10px] tracking-widest text-white/40 uppercase mb-1">Admin Panel</p>
        <h1 className="text-[17px] font-bold tracking-tight">Thuis</h1>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setPage(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
              ${page === id
                ? "bg-white/10 text-white"
                : "text-white/50 hover:text-white/80 hover:bg-white/5"
              }`}
          >
            <Icon size={16} strokeWidth={1.8} />
            <span className="flex-1 text-left">{label}</span>
            {badge[id] !== undefined && (
              <span className="text-[10px] bg-white/10 text-white/50 px-2 py-0.5 rounded-full">
                {badge[id]}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-white/10">
        <p className="text-[10px] text-white/25 tracking-wide">Kerala Architecture</p>
      </div>
    </aside>
  );
}
