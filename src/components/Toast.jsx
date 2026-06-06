import { useAdmin } from "../context/AdminContext";
import { CheckCircle, AlertCircle } from "lucide-react";

export default function Toast() {
  const { toast } = useAdmin();
  if (!toast) return null;

  const isError = toast.type === "error";

  return (
    <div
      className={`fixed top-5 right-5 z-[999] flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-sm font-medium border transition-all duration-300
        ${isError
          ? "bg-red-50 text-red-800 border-red-200"
          : "bg-green-50 text-green-800 border-green-200"
        }`}
    >
      {isError ? (
        <AlertCircle size={16} className="text-red-500 shrink-0" />
      ) : (
        <CheckCircle size={16} className="text-green-500 shrink-0" />
      )}
      {toast.msg}
    </div>
  );
}
