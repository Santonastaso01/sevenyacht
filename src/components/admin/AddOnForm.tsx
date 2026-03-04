"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { AddOn, PriceType } from "@/lib/types";

interface AddOnFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<AddOn, "id">) => void;
  addon?: AddOn | null;
}

export function AddOnForm({ isOpen, onClose, onSave, addon }: AddOnFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [priceType, setPriceType] = useState<PriceType>("FIXED");
  const [priceValue, setPriceValue] = useState(0);
  const [active, setActive] = useState(true);
  const [icon, setIcon] = useState("");

  useEffect(() => {
    if (addon) {
      setName(addon.name);
      setDescription(addon.description);
      setPriceType(addon.price_type);
      setPriceValue(addon.price_value);
      setActive(addon.active);
      setIcon(addon.icon);
    } else {
      setName("");
      setDescription("");
      setPriceType("FIXED");
      setPriceValue(0);
      setActive(true);
      setIcon("");
    }
  }, [addon, isOpen]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({ name, description, price_type: priceType, price_value: priceValue, active, icon });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={addon ? "Edit Add-on" : "Add Add-on"} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-muted">Description</label>
          <textarea
            className="bg-white border border-border text-black placeholder-black/40 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors min-h-[60px]"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm text-muted">Price Type</label>
            <select
              className="bg-white border border-border text-black rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
              value={priceType}
              onChange={(e) => setPriceType(e.target.value as PriceType)}
            >
              <option value="FIXED">Fixed</option>
              <option value="PER_DAY">Per Day</option>
            </select>
          </div>
          <Input label="Price (€)" type="number" value={String(priceValue)} onChange={(e) => setPriceValue(Number(e.target.value))} min={0} required />
        </div>
        <Input label="Icon (emoji or name)" value={icon} onChange={(e) => setIcon(e.target.value)} placeholder="🍾" />
        <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
          <input type="checkbox" className="accent-black" checked={active} onChange={(e) => setActive(e.target.checked)} />
          Active
        </label>
        <div className="flex gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" className="flex-1">{addon ? "Update" : "Add"} Add-on</Button>
        </div>
      </form>
    </Modal>
  );
}
