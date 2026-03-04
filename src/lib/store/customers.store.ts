"use client";
import { create } from "zustand";
import { seedCustomers } from "@/lib/data/seed";
import type { Customer } from "@/lib/types";

interface CustomersState {
  customers: Customer[];
  addCustomer: (c: Omit<Customer, "id" | "created_at">) => Customer;
  getById: (id: string) => Customer | undefined;
  getByEmail: (email: string) => Customer | undefined;
}

export const useCustomersStore = create<CustomersState>()((set, get) => ({
  customers: seedCustomers,
  addCustomer: (c) => {
    const newCustomer: Customer = {
      ...c,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };
    set((s) => ({ customers: [...s.customers, newCustomer] }));
    return newCustomer;
  },
  getById: (id) => get().customers.find((c) => c.id === id),
  getByEmail: (email) => get().customers.find((c) => c.email === email),
}));
