"use client";
import { useState } from "react";
import { useVesselsStore } from "@/lib/store/vessels.store";
import { VesselTable } from "@/components/admin/VesselTable";
import { VesselForm } from "@/components/admin/VesselForm";
import { Button } from "@/components/ui/Button";
import { showToast } from "@/components/ui/Toaster";
import { Plus } from "lucide-react";
import type { Vessel } from "@/lib/types";

export default function AdminVesselsPage() {
  const vessels = useVesselsStore((s) => s.vessels);
  const addVessel = useVesselsStore((s) => s.addVessel);
  const updateVessel = useVesselsStore((s) => s.updateVessel);
  const deleteVessel = useVesselsStore((s) => s.deleteVessel);
  const [formOpen, setFormOpen] = useState(false);
  const [editingVessel, setEditingVessel] = useState<Vessel | null>(null);

  function handleSave(data: Omit<Vessel, "id" | "created_at">) {
    if (editingVessel) {
      updateVessel(editingVessel.id, data);
      showToast(`${data.name} updated`, "success");
    } else {
      addVessel(data);
      showToast(`${data.name} added`, "success");
    }
    setEditingVessel(null);
  }

  function handleEdit(vessel: Vessel) {
    setEditingVessel(vessel);
    setFormOpen(true);
  }

  function handleDelete(id: string) {
    const v = vessels.find((x) => x.id === id);
    if (v && confirm(`Delete "${v.name}"? This cannot be undone.`)) {
      deleteVessel(id);
      showToast(`${v.name} deleted`, "success");
    }
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <p className="text-muted text-sm">{vessels.length} vessel{vessels.length !== 1 ? "s" : ""}</p>
        <Button
          size="sm"
          onClick={() => {
            setEditingVessel(null);
            setFormOpen(true);
          }}
        >
          <Plus size={14} /> Add Vessel
        </Button>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <VesselTable vessels={vessels} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <VesselForm
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingVessel(null);
        }}
        onSave={handleSave}
        vessel={editingVessel}
      />
    </div>
  );
}
