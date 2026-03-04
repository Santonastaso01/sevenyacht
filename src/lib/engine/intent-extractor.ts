import type { Vessel, SlotType } from "@/lib/types";

export type Intent =
  | { type: "SELECT_VESSEL"; vessel_id: string }
  | { type: "SET_DATE"; date: string }
  | { type: "SET_GUESTS"; count: number }
  | { type: "SET_SLOT"; slot: SlotType }
  | { type: "CONFIRM" }
  | { type: "CANCEL" }
  | { type: "UNKNOWN"; raw: string };

const MONTH_MAP: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  january: 0, february: 1, march: 2, april: 3, june: 5, july: 6,
  august: 7, september: 8, october: 9, november: 10, december: 11,
};

function parseDateFromText(text: string): string | null {
  // ISO format
  const isoMatch = text.match(/\d{4}-\d{2}-\d{2}/);
  if (isoMatch) return isoMatch[0];

  // DD/MM/YYYY or DD-MM-YYYY
  const numericMatch = text.match(/(\d{1,2})[\/\-\.](\d{1,2})(?:[\/\-\.](\d{2,4}))?/);
  if (numericMatch) {
    const day = parseInt(numericMatch[1]);
    const month = parseInt(numericMatch[2]) - 1;
    const year = numericMatch[3]
      ? parseInt(numericMatch[3].length === 2 ? "20" + numericMatch[3] : numericMatch[3])
      : new Date().getFullYear();
    const d = new Date(year, month, day);
    if (!isNaN(d.getTime())) return d.toISOString().split("T")[0];
  }

  // "June 15" or "15 June"
  const monthNameMatch = text.match(/(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec\w*)/i) ||
                         text.match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec\w*)\s+(\d{1,2})/i);
  if (monthNameMatch) {
    const hasLeadingDay = /^\d/.test(monthNameMatch[0]);
    const day = parseInt(hasLeadingDay ? monthNameMatch[1] : monthNameMatch[2]);
    const monthKey = (hasLeadingDay ? monthNameMatch[2] : monthNameMatch[1]).toLowerCase().slice(0, 3);
    const month = MONTH_MAP[monthKey];
    if (month !== undefined) {
      const year = new Date().getFullYear();
      const d = new Date(year, month, day);
      if (!isNaN(d.getTime())) return d.toISOString().split("T")[0];
    }
  }

  return null;
}

export function extractIntent(text: string, vessels: Vessel[]): Intent {
  const normalized = text.toLowerCase().trim();

  // Cancel/exit first
  if (/\b(no|cancel|stop|exit|nevermind|never mind|quit)\b/.test(normalized)) {
    return { type: "CANCEL" };
  }

  // Confirm signals
  if (/\b(yes|confirm|ok|okay|proceed|book|go ahead|sure|si|sì|conferma|perfetto)\b/.test(normalized)) {
    return { type: "CONFIRM" };
  }

  // Vessel name matching
  for (const vessel of vessels) {
    if (
      normalized.includes(vessel.name.toLowerCase()) ||
      normalized.includes(vessel.slug.toLowerCase())
    ) {
      return { type: "SELECT_VESSEL", vessel_id: vessel.id };
    }
  }

  // Slot type
  if (/\bhalf.?day\b/.test(normalized)) return { type: "SET_SLOT", slot: "HALF_DAY" };
  if (/\bfull.?day\b/.test(normalized)) return { type: "SET_SLOT", slot: "FULL_DAY" };
  if (/\bmulti.?day\b|\bseveral days\b|\bmultiple days\b/.test(normalized)) {
    return { type: "SET_SLOT", slot: "MULTI_DAY" };
  }

  // Guest count
  const guestMatch = normalized.match(/(\d+)\s*(person|people|guest|pax|adult|passenger)/);
  if (guestMatch) return { type: "SET_GUESTS", count: parseInt(guestMatch[1]) };

  // Standalone number (likely guest count in GUESTS step)
  const standaloneNum = normalized.match(/^\s*(\d+)\s*$/);
  if (standaloneNum) {
    const n = parseInt(standaloneNum[1]);
    if (n >= 1 && n <= 20) return { type: "SET_GUESTS", count: n };
  }

  // Date parsing
  const parsedDate = parseDateFromText(normalized);
  if (parsedDate) return { type: "SET_DATE", date: parsedDate };

  return { type: "UNKNOWN", raw: text };
}
