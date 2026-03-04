"use client";
import { create } from "zustand";
import { seedBookings } from "@/lib/data/seed";
import type { Booking, BookingStatus, PaymentStatus } from "@/lib/types";

interface BookingsState {
  bookings: Booking[];
  addBooking: (b: Omit<Booking, "id" | "created_at" | "updated_at">) => Booking;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  cancelBooking: (id: string) => void;
  getById: (id: string) => Booking | undefined;
  getByVessel: (vessel_id: string) => Booking[];
  getActiveBookings: () => Booking[];
}

export const useBookingsStore = create<BookingsState>()((set, get) => ({
  bookings: seedBookings,
  addBooking: (b) => {
    const now = new Date().toISOString();
    const newBooking: Booking = { ...b, id: crypto.randomUUID(), created_at: now, updated_at: now };
    set((s) => ({ bookings: [...s.bookings, newBooking] }));
    return newBooking;
  },
  updateBooking: (id, patch) =>
    set((s) => ({
      bookings: s.bookings.map((b) =>
        b.id === id ? { ...b, ...patch, updated_at: new Date().toISOString() } : b
      ),
    })),
  cancelBooking: (id) =>
    set((s) => ({
      bookings: s.bookings.map((b) =>
        b.id === id
          ? { ...b, status: "CANCELLED" as BookingStatus, payment_status: "REFUNDED" as PaymentStatus, updated_at: new Date().toISOString() }
          : b
      ),
    })),
  getById: (id) => get().bookings.find((b) => b.id === id),
  getByVessel: (vessel_id) => get().bookings.filter((b) => b.vessel_id === vessel_id),
  getActiveBookings: () =>
    get().bookings.filter((b) => !["CANCELLED"].includes(b.status)),
}));
