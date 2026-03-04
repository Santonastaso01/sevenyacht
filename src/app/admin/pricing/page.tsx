"use client";
import { useState } from "react";
import { usePricingStore } from "@/lib/store/pricing.store";
import { useVesselsStore } from "@/lib/store/vessels.store";
import { PricingTable } from "@/components/admin/PricingTable";
import { PricingForm } from "@/components/admin/PricingForm";
import { Button } from "@/components/ui/Button";
import { showToast } from "@/components/ui/Toaster";
import { Plus } from "lucide-react";
import type { SeasonalPricing } from "@/lib/types";

export default function AdminPricingPage() {
  const pricing = usePricingStore((s) => s.pricing);
  const addPricing = usePricingStore((s) => s.addPricing);
  const updatePricing = usePricingStore((s) => s.updatePricing);
  const deletePricing = usePricingStore((s) => s.deletePricing);
  const vessels = useVesselsStore((s) => s.vessels);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<SeasonalPricing | null>(null);

  function handleSave(data: Omit<SeasonalPricing, "id">) {
    if (editing) {
      updatePricing(editing.id, data);
      showToast("Pricing updated", "success");
    } else {
      addPricing(data);
      showToast("Pricing added", "success");
    }
    setEditing(null);
  }

  function handleEdit(p: SeasonalPricing) {
    setEditing(p);
    setFormOpen(true);
  }

  function handleDelete(id: string) {
    if (confirm("Delete this pricing record?")) {
      deletePricing(id);
      showToast("Pricing deleted", "success");
    }
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <p className="text-muted text-sm">{pricing.length} pricing record{pricing.length !== 1 ? "s" : ""}</p>
        <Button
          size="sm"
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          <Plus size={14} /> Add Pricing
        </Button>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <PricingTable pricing={pricing} vessels={vessels} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <PricingForm
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
        pricing={editing}
        vessels={vessels}
      />
    </div>
  );
}
