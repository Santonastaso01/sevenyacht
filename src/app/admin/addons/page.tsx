"use client";
import { useState } from "react";
import { useAddOnsStore } from "@/lib/store/addons.store";
import { AddOnTable } from "@/components/admin/AddOnTable";
import { AddOnForm } from "@/components/admin/AddOnForm";
import { Button } from "@/components/ui/Button";
import { showToast } from "@/components/ui/Toaster";
import { Plus } from "lucide-react";
import type { AddOn } from "@/lib/types";

export default function AdminAddonsPage() {
  const addons = useAddOnsStore((s) => s.addons);
  const addAddOn = useAddOnsStore((s) => s.addAddOn);
  const updateAddOn = useAddOnsStore((s) => s.updateAddOn);
  const deleteAddOn = useAddOnsStore((s) => s.deleteAddOn);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AddOn | null>(null);

  function handleSave(data: Omit<AddOn, "id">) {
    if (editing) {
      updateAddOn(editing.id, data);
      showToast(`${data.name} updated`, "success");
    } else {
      addAddOn(data);
      showToast(`${data.name} added`, "success");
    }
    setEditing(null);
  }

  function handleEdit(addon: AddOn) {
    setEditing(addon);
    setFormOpen(true);
  }

  function handleDelete(id: string) {
    const a = addons.find((x) => x.id === id);
    if (a && confirm(`Delete "${a.name}"?`)) {
      deleteAddOn(id);
      showToast(`${a.name} deleted`, "success");
    }
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <p className="text-muted text-sm">{addons.length} add-on{addons.length !== 1 ? "s" : ""}</p>
        <Button
          size="sm"
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          <Plus size={14} /> Add Add-on
        </Button>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <AddOnTable addons={addons} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <AddOnForm
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
        addon={editing}
      />
    </div>
  );
}
