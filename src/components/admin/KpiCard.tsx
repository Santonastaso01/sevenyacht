"use client";
import { cn } from "@/lib/utils/cn";
import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
}

export function KpiCard({ label, value, subtitle, icon: Icon, trend }: KpiCardProps) {
  return (
    <div className="bg-surface border border-border rounded-lg p-5">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs uppercase tracking-wider text-muted">{label}</span>
        <div className="w-9 h-9 rounded-md bg-gray-100 border border-gray-200 flex items-center justify-center">
          <Icon size={16} className="text-black" />
        </div>
      </div>
      <p className="text-3xl font-semibold text-black">{value}</p>
      {subtitle && (
        <p
          className={cn(
            "text-xs mt-1",
            trend === "up" ? "text-emerald-600" : trend === "down" ? "text-red-600" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
