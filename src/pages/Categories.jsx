import { useState } from "react";
import { Plus, ImageOff } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { ConfirmModal } from "../components/ui/index";
import CategoryForm from "../components/CategoryForm";

export default function Categories() {
  const { categories, projects, deleteCategory } = useAdmin();

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = () => { setEditId(null); setShowForm(true); };
  const openEdit = (id) => { setEditId(id); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditId(null); };

  const handleDelete = () => {
    if (deleteTarget) { deleteCategory(deleteTarget.id); setDeleteTarget(null); }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 mb-1">Categories</h1>
          <p className="text-sm text-stone-400">
            Manage project categories with name and cover image
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-stone-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-stone-700 transition-colors"
        >
          <Plus size={15} />
          Add Category
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {categories.map((cat) => {
          const count = projects.filter((p) => p.category === cat.name).length;
          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-stone-100 overflow-hidden group"
            >
              {/* Image */}
              <div className="h-44 bg-stone-100 overflow-hidden relative">
                {cat.image ? (
                  <>
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-300">
                    <ImageOff size={32} />
                  </div>
                )}
                {/* Category name on image */}
                <div className="absolute bottom-3 left-4">
                  <p className="text-white font-bold text-base tracking-tight drop-shadow">
                    {cat.name}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="px-4 py-3.5">
                <p className="text-xs text-stone-400 mb-3">
                  {count} project{count !== 1 ? "s" : ""}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(cat.id)}
                    className="flex-1 py-2 text-xs font-semibold bg-stone-100 text-stone-700 rounded-lg hover:bg-stone-200 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() =>
                      setDeleteTarget({ id: cat.id, name: cat.name, type: "category" })
                    }
                    className="flex-1 py-2 text-xs font-semibold bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      {showForm && <CategoryForm editId={editId} onClose={closeForm} />}
      <ConfirmModal
        data={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
