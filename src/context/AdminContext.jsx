import { createContext, useContext, useState, useCallback } from "react";
import { initialProjects, initialCategories, emptyProject, emptyCategory } from "../data/initialData";

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects);
  const [categories, setCategories] = useState(initialCategories);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  }, []);

  // ── Projects ──────────────────────────────────────────
  const addProject = useCallback((data) => {
    const newId = Math.max(...projects.map((p) => p.id), 0) + 1;
    setProjects((prev) => [...prev, { ...data, id: newId }]);
    showToast("Project added successfully");
  }, [projects, showToast]);

  const updateProject = useCallback((id, data) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...data, id } : p)));
    showToast("Project updated successfully");
  }, [showToast]);

  const deleteProject = useCallback((id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    showToast("Project deleted");
  }, [showToast]);

  // ── Categories ────────────────────────────────────────
  const addCategory = useCallback((data) => {
    const newId = Math.max(...categories.map((c) => c.id), 0) + 1;
    setCategories((prev) => [...prev, { ...data, id: newId }]);
    showToast("Category added");
  }, [categories, showToast]);

  const updateCategory = useCallback((id, data) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...data, id } : c)));
    showToast("Category updated");
  }, [showToast]);

  const deleteCategory = useCallback((id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast("Category deleted");
  }, [showToast]);

  return (
    <AdminContext.Provider
      value={{
        projects,
        categories,
        toast,
        setToast,
        showToast,
        addProject,
        updateProject,
        deleteProject,
        addCategory,
        updateCategory,
        deleteCategory,
        emptyProject,
        emptyCategory,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside AdminProvider");
  return ctx;
}
