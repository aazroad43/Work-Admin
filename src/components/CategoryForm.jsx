import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { Field, inputCls } from "./ui/index";

export default function CategoryForm({ editId, onClose }) {
  const { categories, addCategory, updateCategory, showToast, emptyCategory } = useAdmin();

  const existing = editId ? categories.find((c) => c.id === editId) : null;
  const [form, setForm] = useState(existing ? { ...existing } : { ...emptyCategory });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) { showToast("Category name is required", "error"); return; }

    if (editId) {
      updateCategory(editId, form);
    } else {
      addCategory(form);
    }
    onClose();
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-stone-100">
          <h2 className="text-[17px] font-bold tracking-tight text-stone-900">
            {editId ? "Edit Category" : "Add Category"}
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
          <div className="px-7 py-6">
            <Field label="Category Name" required>
              <input
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                className={inputCls}
                placeholder="e.g. Hospitality"
              />
            </Field>

            <Field label="Cover Image URL">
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
              {editId ? "Save Changes" : "Add Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
