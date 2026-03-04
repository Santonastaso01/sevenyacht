"use client";
import type { Vessel } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Pencil, Trash2 } from "lucide-react";

interface VesselTableProps {
  vessels: Vessel[];
  onEdit: (vessel: Vessel) => void;
  onDelete: (id: string) => void;
}

export function VesselTable({ vessels, onEdit, onDelete }: VesselTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-border text-muted text-xs uppercase tracking-wider">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Capacity</th>
            <th className="px-4 py-3">HP</th>
            <th className="px-4 py-3">Speed</th>
            <th className="px-4 py-3">License</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {vessels.map((v) => (
            <tr key={v.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-black font-medium">{v.name}</td>
              <td className="px-4 py-3 text-muted">{v.type}</td>
              <td className="px-4 py-3 text-muted">{v.capacity_max}</td>
              <td className="px-4 py-3 text-muted">{v.hp ?? "—"}</td>
              <td className="px-4 py-3 text-muted">{v.speed_knt ? `${v.speed_knt} knt` : "—"}</td>
              <td className="px-4 py-3">
                {v.requires_license ? (
                  <Badge className="bg-yellow-50 text-yellow-700">Required</Badge>
                ) : (
                  <Badge className="bg-gray-100 text-gray-600">No</Badge>
                )}
              </td>
              <td className="px-4 py-3">
                <Badge className={v.active ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}>
                  {v.active ? "Active" : "Inactive"}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2 justify-end">
                  <button onClick={() => onEdit(v)} className="text-muted hover:text-black transition-colors p-1">
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => onDelete(v.id)} className="text-muted hover:text-red-600 transition-colors p-1">
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {vessels.length === 0 && (
            <tr>
              <td colSpan={8} className="px-4 py-8 text-center text-muted">No vessels found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
