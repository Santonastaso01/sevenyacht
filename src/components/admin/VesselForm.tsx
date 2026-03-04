"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Vessel } from "@/lib/types";

interface VesselFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<Vessel, "id" | "created_at">) => void;
  vessel?: Vessel | null;
}

export function VesselForm({ isOpen, onClose, onSave, vessel }: VesselFormProps) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [capacityMax, setCapacityMax] = useState(8);
  const [requiresLicense, setRequiresLicense] = useState(false);
  const [active, setActive] = useState(true);
  const [lengthM, setLengthM] = useState(40);
  const [yearBuilt, setYearBuilt] = useState(2022);
  const [hp, setHp] = useState(0);
  const [speedKnt, setSpeedKnt] = useState(0);
  const [images, setImages] = useState("");
  const [features, setFeatures] = useState("");

  useEffect(() => {
    if (vessel) {
      setName(vessel.name);
      setSlug(vessel.slug);
      setType(vessel.type);
      setDescription(vessel.description);
      setShortDescription(vessel.short_description);
      setCapacityMax(vessel.capacity_max);
      setRequiresLicense(vessel.requires_license);
      setActive(vessel.active);
      setLengthM(vessel.length_m);
      setYearBuilt(vessel.year_built);
      setHp(vessel.hp ?? 0);
      setSpeedKnt(vessel.speed_knt ?? 0);
      setImages(vessel.images.join("\n"));
      setFeatures(vessel.features.join("\n"));
    } else {
      setName("");
      setSlug("");
      setType("");
      setDescription("");
      setShortDescription("");
      setCapacityMax(8);
      setRequiresLicense(false);
      setActive(true);
      setLengthM(40);
      setYearBuilt(2022);
      setHp(0);
      setSpeedKnt(0);
      setImages("");
      setFeatures("");
    }
  }, [vessel, isOpen]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, "-"),
      type,
      description,
      short_description: shortDescription,
      capacity_max: capacityMax,
      requires_license: requiresLicense,
      active,
      length_m: lengthM,
      year_built: yearBuilt,
      hp: hp || undefined,
      speed_knt: speedKnt || undefined,
      images: images.split("\n").map((s) => s.trim()).filter(Boolean),
      features: features.split("\n").map((s) => s.trim()).filter(Boolean),
    });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={vessel ? "Edit Vessel" : "Add Vessel"} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="auto-generated" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Input label="Type" value={type} onChange={(e) => setType(e.target.value)} placeholder="Sailing Yacht" required />
          <Input label="Capacity" type="number" value={String(capacityMax)} onChange={(e) => setCapacityMax(Number(e.target.value))} min={1} required />
          <Input label="Length (m)" type="number" value={String(lengthM)} onChange={(e) => setLengthM(Number(e.target.value))} required />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Input label="Year Built" type="number" value={String(yearBuilt)} onChange={(e) => setYearBuilt(Number(e.target.value))} required />
          <Input label="HP" type="number" value={String(hp)} onChange={(e) => setHp(Number(e.target.value))} />
          <Input label="Speed (knt)" type="number" value={String(speedKnt)} onChange={(e) => setSpeedKnt(Number(e.target.value))} />
        </div>
        <Input label="Short Description" value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} required />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-muted">Description</label>
          <textarea
            className="bg-white border border-border text-black placeholder-black/40 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors min-h-[80px]"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-muted">Image URLs (one per line)</label>
          <textarea
            className="bg-white border border-border text-black placeholder-black/40 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors min-h-[60px]"
            value={images}
            onChange={(e) => setImages(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-muted">Features (one per line)</label>
          <textarea
            className="bg-white border border-border text-black placeholder-black/40 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors min-h-[60px]"
            value={features}
            onChange={(e) => setFeatures(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
            <input type="checkbox" className="accent-black" checked={requiresLicense} onChange={(e) => setRequiresLicense(e.target.checked)} />
            Requires License
          </label>
          <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
            <input type="checkbox" className="accent-black" checked={active} onChange={(e) => setActive(e.target.checked)} />
            Active
          </label>
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" className="flex-1">{vessel ? "Update" : "Add"} Vessel</Button>
        </div>
      </form>
    </Modal>
  );
}
