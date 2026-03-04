import { format, formatDistanceToNow, parseISO } from "date-fns";

export function formatCurrency(amount: number, currency = "EUR"): string {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency }).format(amount);
}

export function formatDate(dateStr: string, fmt = "dd MMM yyyy"): string {
  try {
    return format(parseISO(dateStr), fmt);
  } catch {
    return dateStr;
  }
}

export function formatDateShort(dateStr: string): string {
  return formatDate(dateStr, "dd MMM");
}

export function formatDateTime(dateStr: string): string {
  return formatDate(dateStr, "dd MMM yyyy, HH:mm");
}

export function formatRelative(dateStr: string): string {
  try {
    return formatDistanceToNow(parseISO(dateStr), { addSuffix: true });
  } catch {
    return dateStr;
  }
}

export function formatSlotType(slot: string): string {
  const map: Record<string, string> = {
    HALF_DAY: "Half Day",
    FULL_DAY: "Full Day",
    MULTI_DAY: "Multi Day",
  };
  return map[slot] ?? slot;
}

export function formatBookingStatus(status: string): string {
  const map: Record<string, string> = {
    DRAFT: "Draft",
    PENDING_PAYMENT: "Pending Payment",
    CONFIRMED: "Confirmed",
    CANCELLED: "Cancelled",
    COMPLETED: "Completed",
  };
  return map[status] ?? status;
}
