"use client";
import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { SeasonalPricing, Vessel } from "@/lib/types";

interface PricingFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<SeasonalPricing, "id">) => void;
  pricing?: SeasonalPricing | null;
  vessels: Vessel[];
}

export function PricingForm({ isOpen, onClose, onSave, pricing, vessels }: PricingFormProps) {
  const [vesselId, setVesselId] = useState("");
  const [seasonName, setSeasonName] = useState("");
  const [seasonStart, setSeasonStart] = useState("");
  const [seasonEnd, setSeasonEnd] = useState("");
  const [halfDayPrice, setHalfDayPrice] = useState(0);
  const [fullDayPrice, setFullDayPrice] = useState(0);
  const [multiDayPrice, setMultiDayPrice] = useState(0);

  useEffect(() => {
    if (pricing) {
      setVesselId(pricing.vessel_id);
      setSeasonName(pricing.season_name);
      setSeasonStart(pricing.season_start);
      setSeasonEnd(pricing.season_end);
      setHalfDayPrice(pricing.half_day_price);
      setFullDayPrice(pricing.full_day_price);
      setMultiDayPrice(pricing.multi_day_price);
    } else {
      setVesselId(vessels[0]?.id ?? "");
      setSeasonName("");
      setSeasonStart("");
      setSeasonEnd("");
      setHalfDayPrice(0);
      setFullDayPrice(0);
      setMultiDayPrice(0);
    }
  }, [pricing, isOpen, vessels]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({
      vessel_id: vesselId,
      season_name: seasonName,
      season_start: seasonStart,
      season_end: seasonEnd,
      half_day_price: halfDayPrice,
      full_day_price: fullDayPrice,
      multi_day_price: multiDayPrice,
    });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={pricing ? "Edit Pricing" : "Add Pricing"} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-muted">Vessel</label>
          <select
            className="bg-white border border-border text-black rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
            value={vesselId}
            onChange={(e) => setVesselId(e.target.value)}
            required
          >
            {vessels.map((v) => (
              <option key={v.id} value={v.id}>{v.name}</option>
            ))}
          </select>
        </div>
        <Input label="Season Name" value={seasonName} onChange={(e) => setSeasonName(e.target.value)} placeholder="High Season" required />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Season Start (MM-DD)" value={seasonStart} onChange={(e) => setSeasonStart(e.target.value)} placeholder="06-01" required />
          <Input label="Season End (MM-DD)" value={seasonEnd} onChange={(e) => setSeasonEnd(e.target.value)} placeholder="09-30" required />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Input label="Half Day (€)" type="number" value={String(halfDayPrice)} onChange={(e) => setHalfDayPrice(Number(e.target.value))} min={0} required />
          <Input label="Full Day (€)" type="number" value={String(fullDayPrice)} onChange={(e) => setFullDayPrice(Number(e.target.value))} min={0} required />
          <Input label="Multi Day (€/day)" type="number" value={String(multiDayPrice)} onChange={(e) => setMultiDayPrice(Number(e.target.value))} min={0} required />
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" className="flex-1">{pricing ? "Update" : "Add"} Pricing</Button>
        </div>
      </form>
    </Modal>
  );
}
