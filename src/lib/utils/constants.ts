export const SLOT_TYPES = [
  { value: "HALF_DAY", label: "Half Day (4h)" },
  { value: "FULL_DAY", label: "Full Day (8h)" },
  { value: "MULTI_DAY", label: "Multi Day" },
] as const;

export const BOOKING_STATUSES = [
  "DRAFT",
  "PENDING_PAYMENT",
  "CONFIRMED",
  "CANCELLED",
  "COMPLETED",
] as const;

export const STATUS_COLORS: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-600",
  PENDING_PAYMENT: "bg-yellow-50 text-yellow-700",
  CONFIRMED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-red-50 text-red-700",
  COMPLETED: "bg-blue-50 text-blue-700",
};

export const PAYMENT_STATUS_COLORS: Record<string, string> = {
  UNPAID: "bg-yellow-50 text-yellow-700",
  PAID: "bg-emerald-50 text-emerald-700",
  REFUNDED: "bg-purple-50 text-purple-700",
};
