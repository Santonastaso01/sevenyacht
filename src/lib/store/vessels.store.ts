"use client";
import { create } from "zustand";
import { seedVessels } from "@/lib/data/seed";
import type { Vessel } from "@/lib/types";

interface VesselsState {
  vessels: Vessel[];
  addVessel: (v: Omit<Vessel, "id" | "created_at">) => void;
  updateVessel: (id: string, patch: Partial<Vessel>) => void;
  deleteVessel: (id: string) => void;
  getBySlug: (slug: string) => Vessel | undefined;
  getById: (id: string) => Vessel | undefined;
}

export const useVesselsStore = create<VesselsState>()((set, get) => ({
  vessels: seedVessels,
  addVessel: (v) =>
    set((s) => ({
      vessels: [
        ...s.vessels,
        { ...v, id: crypto.randomUUID(), created_at: new Date().toISOString() },
      ],
    })),
  updateVessel: (id, patch) =>
    set((s) => ({
      vessels: s.vessels.map((v) => (v.id === id ? { ...v, ...patch } : v)),
    })),
  deleteVessel: (id) =>
    set((s) => ({ vessels: s.vessels.filter((v) => v.id !== id) })),
  getBySlug: (slug) => get().vessels.find((v) => v.slug === slug),
  getById: (id) => get().vessels.find((v) => v.id === id),
}));
