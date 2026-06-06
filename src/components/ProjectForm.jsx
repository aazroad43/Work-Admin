import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { Field, TagInput, inputCls, selectCls, textareaCls } from "./ui/index";

export default function ProjectForm({ editId, onClose }) {
  const { projects, categories, addProject, updateProject, showToast, emptyProject } = useAdmin();

  const existing = editId ? projects.find((p) => p.id === editId) : null;
  const [form, setForm] = useState(
    existing ? { ...existing, tags: [...existing.tags] } : { ...emptyProject }
  );

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) { showToast("Project name is required", "error"); return; }
    if (!form.category) { showToast("Please select a category", "error"); return; }

    if (editId) {
      updateProject(editId, form);
    } else {
      addProject(form);
    }
    onClose();
  };

  // Prevent body scroll while modal open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-start justify-center p-6 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl my-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-stone-100">
          <h2 className="text-[17px] font-bold tracking-tight text-stone-900">
            {editId ? "Edit Project" : "Add New Project"}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-stone-100 hover:bg-stone-200 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit}>
          <div className="px-7 py-5 max-h-[70vh] overflow-y-auto space-y-1">
            <div className="grid grid-cols-2 gap-x-5">
              <Field label="Project Name" required>
                <input
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. The Amber Residence"
                />
              </Field>

              <Field label="Category" required>
                <select
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  className={selectCls}
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Location">
                <input
                  value={form.location}
                  onChange={(e) => set("location", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. Thrissur, Kerala"
                />
              </Field>

              <Field label="Year">
                <input
                  value={form.year}
                  onChange={(e) => set("year", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. 2024"
                />
              </Field>

              <Field label="Area">
                <input
                  value={form.area}
                  onChange={(e) => set("area", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. 4,200 sq ft"
                />
              </Field>

              <Field label="Status">
                <select
                  value={form.status}
                  onChange={(e) => set("status", e.target.value)}
                  className={selectCls}
                >
                  <option>Completed</option>
                  <option>Ongoing</option>
                </select>
              </Field>
            </div>

            <Field label="Image URL">
              <input
                value={form.image}
                onChange={(e) => set("image", e.target.value)}
                className={inputCls}
                placeholder="https://... or /path/to/image.jpg"
              />
              {form.image && (
                <div className="mt-2 w-full h-36 rounded-xl overflow-hidden bg-stone-100">
                  <img
                    src={form.image}
                    alt="preview"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                </div>
              )}
            </Field>

            <Field label="Description">
              <textarea
                value={form.desc}
                onChange={(e) => set("desc", e.target.value)}
                className={textareaCls}
                placeholder="Describe the project..."
              />
            </Field>

            <Field label="Tags">
              <TagInput value={form.tags} onChange={(v) => set("tags", v)} />
            </Field>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2.5 px-7 py-4 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold bg-stone-100 text-stone-700 rounded-lg hover:bg-stone-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold bg-stone-900 text-white rounded-lg hover:bg-stone-700 transition-colors"
            >
              {editId ? "Save Changes" : "Add Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
