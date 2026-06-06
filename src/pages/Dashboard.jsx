import { useAdmin } from "../context/AdminContext";
import { StatusPill } from "../components/ui/index";

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-stone-100">
      <p className="text-[10px] font-semibold tracking-widest uppercase text-stone-400 mb-3">
        {label}
      </p>
      <p className={`text-4xl font-extrabold tracking-tight leading-none ${accent}`}>{value}</p>
      <p className="text-xs text-stone-400 mt-2">{sub}</p>
    </div>
  );
}

export default function Dashboard() {
  const { projects, categories } = useAdmin();

  const total = projects.length;
  const completed = projects.filter((p) => p.status === "Completed").length;
  const ongoing = projects.filter((p) => p.status === "Ongoing").length;

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 mb-1">Dashboard</h1>
        <p className="text-sm text-stone-400">Overview of your architecture portfolio</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Projects" value={total} sub="All time" accent="text-stone-900" />
        <StatCard label="Completed" value={completed} sub="Delivered" accent="text-emerald-700" />
        <StatCard label="Ongoing" value={ongoing} sub="In progress" accent="text-amber-600" />
        <StatCard label="Categories" value={categories.length} sub="Project types" accent="text-blue-700" />
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Category breakdown */}
        <div className="bg-white rounded-2xl p-6 border border-stone-100">
          <h3 className="text-sm font-bold text-stone-800 mb-5">By Category</h3>
          <div className="space-y-4">
            {categories.map((cat) => {
              const count = projects.filter((p) => p.category === cat.name).length;
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <div key={cat.id}>
                  <div className="flex justify-between text-xs mb-1.5 text-stone-500">
                    <span className="font-medium text-stone-700">{cat.name}</span>
                    <span>{count} projects</span>
                  </div>
                  <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-stone-900 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent projects */}
        <div className="bg-white rounded-2xl p-6 border border-stone-100">
          <h3 className="text-sm font-bold text-stone-800 mb-4">Recent Projects</h3>
          <div className="space-y-1">
            {[...projects].reverse().slice(0, 6).map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 py-2 border-b border-stone-50 last:border-0"
              >
                <div className="w-9 h-9 rounded-lg bg-stone-100 overflow-hidden shrink-0">
                  <img
                    src={p.image}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-stone-800 truncate">{p.name}</p>
                  <p className="text-[10px] text-stone-400">
                    {p.category} · {p.year}
                  </p>
                </div>
                <StatusPill status={p.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
