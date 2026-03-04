"use client";
import { create } from "zustand";

const ADMIN_EMAIL = "admin@sevenyacht.com";
const ADMIN_PASSWORD = "admin123";

interface AuthState {
  isAuthenticated: boolean;
  adminEmail: string | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  isAuthenticated: false,
  adminEmail: null,
  login: (email, password) => {
    const valid = email === ADMIN_EMAIL && password === ADMIN_PASSWORD;
    if (valid) set({ isAuthenticated: true, adminEmail: email });
    return valid;
  },
  logout: () => set({ isAuthenticated: false, adminEmail: null }),
}));
