"use client";
import { useAuthStore } from "@/lib/store/auth.store";
import { Menu } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  onMenuToggle: () => void;
}

export function AdminHeader({ title, onMenuToggle }: AdminHeaderProps) {
  const adminEmail = useAuthStore((s) => s.adminEmail);

  return (
    <header className="h-16 border-b border-border bg-white flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="text-muted hover:text-black lg:hidden"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-xl font-semibold text-black">{title}</h1>
      </div>
      {adminEmail && (
        <span className="text-xs text-muted bg-surface border border-border px-3 py-1.5 rounded-full">
          {adminEmail}
        </span>
      )}
    </header>
  );
}
