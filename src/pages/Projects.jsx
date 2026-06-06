import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { StatusPill, ConfirmModal } from "../components/ui/index";
import ProjectForm from "../components/ProjectForm";

export default function Projects() {
  const { projects, categories, deleteProject } = useAdmin();

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = projects.filter((p) => {
    const matchCat = filterCat === "All" || p.category === filterCat;
    const matchStatus = filterStatus === "All" || p.status === filterStatus;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchStatus && matchSearch;
  });

  const openAdd = () => { setEditId(null); setShowForm(true); };
  const openEdit = (id) => { setEditId(id); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditId(null); };

  const handleDelete = () => {
    if (deleteTarget) { deleteProject(deleteTarget.id); setDeleteTarget(null); }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 mb-1">Projects</h1>
          <p className="text-sm text-stone-400">
            {filtered.length} of {projects.length} projects
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-stone-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-stone-700 transition-colors"
        >
          <Plus size={15} />
          Add Project
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="pl-8 pr-4 py-2 text-sm border border-stone-200 rounded-lg outline-none focus:border-stone-400 transition-colors w-52"
          />
        </div>
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="px-3 py-2 text-sm border border-stone-200 rounded-lg outline-none focus:border-stone-400 bg-white cursor-pointer"
        >
          <option value="All">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 text-sm border border-stone-200 rounded-lg outline-none focus:border-stone-400 bg-white cursor-pointer"
        >
          <option value="All">All Status</option>
          <option>Completed</option>
          <option>Ongoing</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-100">
                {["Project", "Category", "Location", "Year", "Area", "Status", "Actions"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-[10px] font-semibold tracking-widest uppercase text-stone-400"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr
                  key={p.id}
                  className={`border-b border-stone-50 hover:bg-stone-50/70 transition-colors ${
                    i % 2 === 1 ? "bg-stone-50/30" : "bg-white"
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-stone-100 overflow-hidden shrink-0">
                        <img
                          src={p.image}
                          alt=""
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.style.display = "none"; }}
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-stone-900 text-[13px]">{p.name}</p>
                        <p className="text-[10px] text-stone-400">
                          {p.tags.slice(0, 2).join(" · ")}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-stone-500 text-[13px]">{p.category}</td>
                  <td className="px-4 py-3 text-stone-500 text-[13px]">{p.location}</td>
                  <td className="px-4 py-3 text-stone-500 text-[13px]">{p.year}</td>
                  <td className="px-4 py-3 text-stone-500 text-[13px] whitespace-nowrap">{p.area}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={p.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(p.id)}
                        className="px-3 py-1.5 text-[11px] font-semibold bg-stone-100 text-stone-700 rounded-lg hover:bg-stone-200 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteTarget({ id: p.id, name: p.name, type: "project" })}
                        className="px-3 py-1.5 text-[11px] font-semibold bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-stone-400 text-sm">
                    No projects found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {showForm && <ProjectForm editId={editId} onClose={closeForm} />}
      <ConfirmModal
        data={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
