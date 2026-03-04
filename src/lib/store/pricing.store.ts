"use client";
import { create } from "zustand";
import { seedPricing } from "@/lib/data/seed";
import type { SeasonalPricing } from "@/lib/types";

interface PricingState {
  pricing: SeasonalPricing[];
  addPricing: (p: Omit<SeasonalPricing, "id">) => void;
  updatePricing: (id: string, patch: Partial<SeasonalPricing>) => void;
  deletePricing: (id: string) => void;
  getPricingForVessel: (vessel_id: string) => SeasonalPricing[];
}

export const usePricingStore = create<PricingState>()((set, get) => ({
  pricing: seedPricing,
  addPricing: (p) =>
    set((s) => ({ pricing: [...s.pricing, { ...p, id: crypto.randomUUID() }] })),
  updatePricing: (id, patch) =>
    set((s) => ({
      pricing: s.pricing.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    })),
  deletePricing: (id) =>
    set((s) => ({ pricing: s.pricing.filter((p) => p.id !== id) })),
  getPricingForVessel: (vessel_id) =>
    get().pricing.filter((p) => p.vessel_id === vessel_id),
}));
