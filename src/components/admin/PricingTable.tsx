"use client";
import type { SeasonalPricing, Vessel } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils/format";
import { Pencil, Trash2 } from "lucide-react";

interface PricingTableProps {
  pricing: SeasonalPricing[];
  vessels: Vessel[];
  onEdit: (p: SeasonalPricing) => void;
  onDelete: (id: string) => void;
}

export function PricingTable({ pricing, vessels, onEdit, onDelete }: PricingTableProps) {
  const vesselName = (id: string) => vessels.find((v) => v.id === id)?.name ?? id;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-border text-muted text-xs uppercase tracking-wider">
            <th className="px-4 py-3">Vessel</th>
            <th className="px-4 py-3">Season</th>
            <th className="px-4 py-3">Period</th>
            <th className="px-4 py-3">Half Day</th>
            <th className="px-4 py-3">Full Day</th>
            <th className="px-4 py-3">Multi Day</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {pricing.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-black font-medium">{vesselName(p.vessel_id)}</td>
              <td className="px-4 py-3">
                <Badge className="bg-gray-100 text-gray-600">{p.season_name}</Badge>
              </td>
              <td className="px-4 py-3 text-muted text-xs">{p.season_start} → {p.season_end}</td>
              <td className="px-4 py-3 text-muted">{formatCurrency(p.half_day_price)}</td>
              <td className="px-4 py-3 text-muted">{formatCurrency(p.full_day_price)}</td>
              <td className="px-4 py-3 text-muted">{formatCurrency(p.multi_day_price)}</td>
              <td className="px-4 py-3">
                <div className="flex gap-2 justify-end">
                  <button onClick={() => onEdit(p)} className="text-muted hover:text-black transition-colors p-1">
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => onDelete(p.id)} className="text-muted hover:text-red-600 transition-colors p-1">
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {pricing.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-8 text-center text-muted">No pricing records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
