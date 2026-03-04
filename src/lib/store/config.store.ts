"use client";
import { create } from "zustand";
import type { SystemConfig } from "@/lib/types";

const defaultConfig: SystemConfig = {
  deposit_percentage: 30,
  buffer_hours: 2,
  skipper_fee_per_day: 150,
  currency: "EUR",
  whatsapp_number: "+39 347 9254653",
  contact_email: "info@sevenyacht.it",
  company_name: "Seven Yacht",
  company_address: "Porto Cervo Marina, molo M, 07021 (SS), Sardinia, Italy",
};

interface ConfigState {
  config: SystemConfig;
  updateConfig: (patch: Partial<SystemConfig>) => void;
  resetConfig: () => void;
}

export const useConfigStore = create<ConfigState>()((set) => ({
  config: defaultConfig,
  updateConfig: (patch) =>
    set((s) => ({ config: { ...s.config, ...patch } })),
  resetConfig: () => set({ config: defaultConfig }),
}));
