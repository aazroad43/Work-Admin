import { useState } from "react";
import { AdminProvider } from "./context/AdminContext";
import Sidebar from "./components/Sidebar";
import Toast from "./components/Toast";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Categories from "./pages/Categories";

function AdminLayout() {
  const [page, setPage] = useState("dashboard");

  const pages = {
    dashboard: <Dashboard />,
    projects: <Projects />,
    categories: <Categories />,
  };

  return (
    <div className="flex min-h-screen bg-stone-50 font-sans">
      <Sidebar page={page} setPage={setPage} />
      <main className="flex-1 overflow-auto">
        {pages[page]}
      </main>
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <AdminLayout />
    </AdminProvider>
  );
}
