"use client";
import type { AddOn } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils/format";
import { Pencil, Trash2 } from "lucide-react";

interface AddOnTableProps {
  addons: AddOn[];
  onEdit: (a: AddOn) => void;
  onDelete: (id: string) => void;
}

export function AddOnTable({ addons, onEdit, onDelete }: AddOnTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-border text-muted text-xs uppercase tracking-wider">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Price Type</th>
            <th className="px-4 py-3">Price</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {addons.map((a) => (
            <tr key={a.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-black font-medium">{a.name}</td>
              <td className="px-4 py-3">
                <Badge className="bg-gray-100 text-gray-600">
                  {a.price_type === "PER_DAY" ? "Per Day" : "Fixed"}
                </Badge>
              </td>
              <td className="px-4 py-3 text-muted">{formatCurrency(a.price_value)}</td>
              <td className="px-4 py-3">
                <Badge className={a.active ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}>
                  {a.active ? "Active" : "Inactive"}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2 justify-end">
                  <button onClick={() => onEdit(a)} className="text-muted hover:text-black transition-colors p-1">
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => onDelete(a.id)} className="text-muted hover:text-red-600 transition-colors p-1">
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {addons.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-muted">No add-ons found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
