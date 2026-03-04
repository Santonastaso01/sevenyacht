"use client";
import { create } from "zustand";
import { seedAddOns } from "@/lib/data/seed";
import type { AddOn } from "@/lib/types";

interface AddOnsState {
  addons: AddOn[];
  addAddOn: (a: Omit<AddOn, "id">) => void;
  updateAddOn: (id: string, patch: Partial<AddOn>) => void;
  deleteAddOn: (id: string) => void;
  getActiveAddOns: () => AddOn[];
}

export const useAddOnsStore = create<AddOnsState>()((set, get) => ({
  addons: seedAddOns,
  addAddOn: (a) =>
    set((s) => ({ addons: [...s.addons, { ...a, id: crypto.randomUUID() }] })),
  updateAddOn: (id, patch) =>
    set((s) => ({
      addons: s.addons.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    })),
  deleteAddOn: (id) =>
    set((s) => ({ addons: s.addons.filter((a) => a.id !== id) })),
  getActiveAddOns: () => get().addons.filter((a) => a.active),
}));
