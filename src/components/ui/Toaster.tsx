"use client";
import { useEffect, useState } from "react";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

let toastListeners: ((t: Toast) => void)[] = [];

export function showToast(message: string, type: Toast["type"] = "success") {
  const toast: Toast = { id: crypto.randomUUID(), message, type };
  toastListeners.forEach((fn) => fn(toast));
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handler = (t: Toast) => {
      setToasts((prev) => [...prev, t]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== t.id));
      }, 4000);
    };
    toastListeners.push(handler);
    return () => {
      toastListeners = toastListeners.filter((fn) => fn !== handler);
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-[200] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-5 py-3 rounded-xl text-sm shadow-lg border ${
            t.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : t.type === "error"
              ? "bg-red-50 text-red-800 border-red-200"
              : "bg-surface text-black border-border"
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
