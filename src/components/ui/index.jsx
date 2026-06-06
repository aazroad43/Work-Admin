import { useState } from "react";
import { X, Trash2 } from "lucide-react";

// ── StatusPill ────────────────────────────────────────────
export function StatusPill({ status }) {
  const styles = {
    Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Ongoing: "bg-amber-50 text-amber-700 border-amber-200",
  };
  const dots = {
    Completed: "bg-emerald-500",
    Ongoing: "bg-amber-400",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
        styles[status] ?? "bg-gray-50 text-gray-600 border-gray-200"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status] ?? "bg-gray-400"}`} />
      {status}
    </span>
  );
}

// ── TagInput ──────────────────────────────────────────────
export function TagInput({ value, onChange }) {
  const [input, setInput] = useState("");

  const add = () => {
    const t = input.trim();
    if (t && !value.includes(t)) onChange([...value, t]);
    setInput("");
  };

  return (
    <div>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {value.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-stone-900 text-white px-2.5 py-1 rounded-full"
            >
              {t}
              <button
                type="button"
                onClick={() => onChange(value.filter((x) => x !== t))}
                className="text-white/50 hover:text-white transition-colors"
              >
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder="Type tag & press Enter"
          className="flex-1 px-3 py-2 text-sm border border-stone-200 rounded-lg outline-none focus:border-stone-400 transition-colors"
        />
        <button
          type="button"
          onClick={add}
          className="px-4 py-2 bg-stone-900 text-white text-sm font-medium rounded-lg hover:bg-stone-700 transition-colors"
        >
          Add
        </button>
      </div>
    </div>
  );
}

// ── Field ─────────────────────────────────────────────────
export function Field({ label, required, children }) {
  return (
    <div className="mb-4">
      <label className="block text-[11px] font-semibold tracking-widest uppercase text-stone-500 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

// ── ConfirmModal ──────────────────────────────────────────
export function ConfirmModal({ data, onConfirm, onCancel }) {
  if (!data) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm p-7 shadow-2xl">
        <div className="w-11 h-11 bg-red-50 rounded-full flex items-center justify-center mb-4">
          <Trash2 size={20} className="text-red-500" />
        </div>
        <h3 className="text-[15px] font-bold text-stone-900 mb-2">
          Delete {data.type === "project" ? "Project" : "Category"}?
        </h3>
        <p className="text-sm text-stone-500 leading-relaxed mb-6">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-stone-700">"{data.name}"</span>?
          This action cannot be undone.
        </p>
        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-semibold bg-stone-100 text-stone-700 rounded-lg hover:bg-stone-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Shared input / select / textarea class helpers ────────
export const inputCls =
  "w-full px-3 py-2 text-sm border border-stone-200 rounded-lg outline-none focus:border-stone-400 transition-colors bg-white";
export const selectCls = `${inputCls} cursor-pointer`;
export const textareaCls = `${inputCls} resize-y min-h-[88px] font-[inherit]`;
