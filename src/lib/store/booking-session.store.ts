"use client";
import { create } from "zustand";
import type { BookingSession, BookingStep, SlotType, ChatMessage } from "@/lib/types";

interface BookingSessionActions {
  openWidget: (preselectedVesselId?: string) => void;
  closeWidget: () => void;
  resetSession: () => void;
  addMessage: (msg: Omit<ChatMessage, "id" | "timestamp">) => void;
  advanceTo: (step: BookingStep) => void;
  setVessel: (id: string) => void;
  setDates: (start: string, end: string, slot: SlotType) => void;
  setGuests: (n: number) => void;
  toggleSkipper: (v: boolean) => void;
  toggleAddon: (id: string) => void;
  setCustomerInfo: (name: string, email: string, phone: string) => void;
  setCalculatedPrice: (total: number, deposit: number) => void;
  setError: (error: string | null) => void;
}

const initialSession: BookingSession = {
  step: "IDLE",
  isOpen: false,
  vessel_id: null,
  start_date: null,
  end_date: null,
  slot_type: null,
  guests: null,
  skipper_required: false,
  selected_addons: [],
  customer_name: null,
  customer_email: null,
  customer_phone: null,
  calculated_price: null,
  deposit_amount: null,
  messages: [],
  error: null,
};

export const useBookingSessionStore = create<BookingSession & BookingSessionActions>()((set) => ({
  ...initialSession,
  openWidget: (preselectedVesselId) => {
    set({
      isOpen: true,
      step: preselectedVesselId ? "DATE_SELECTION" : "VESSEL_SELECTION",
      vessel_id: preselectedVesselId ?? null,
      messages: [],
    });
  },
  closeWidget: () => set({ isOpen: false }),
  resetSession: () => set({ ...initialSession }),
  addMessage: (msg) =>
    set((s) => ({
      messages: [
        ...s.messages,
        { ...msg, id: crypto.randomUUID(), timestamp: new Date().toISOString() },
      ],
    })),
  advanceTo: (step) => set({ step }),
  setVessel: (id) => set({ vessel_id: id }),
  setDates: (start, end, slot) => set({ start_date: start, end_date: end, slot_type: slot }),
  setGuests: (n) => set({ guests: n }),
  toggleSkipper: (v) => set({ skipper_required: v }),
  toggleAddon: (id) =>
    set((s) => ({
      selected_addons: s.selected_addons.includes(id)
        ? s.selected_addons.filter((a) => a !== id)
        : [...s.selected_addons, id],
    })),
  setCustomerInfo: (name, email, phone) =>
    set({ customer_name: name, customer_email: email, customer_phone: phone }),
  setCalculatedPrice: (total, deposit) =>
    set({ calculated_price: total, deposit_amount: deposit }),
  setError: (error) => set({ error }),
}));
