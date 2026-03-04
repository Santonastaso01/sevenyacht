import type { SeasonalPricing } from "@/lib/types";

export const seedPricing: SeasonalPricing[] = [
  // Novamarine Seventug
  { id: "p-001", vessel_id: "v-001", season_name: "Bassa", season_start: "11-01", season_end: "04-30", half_day_price: 450, full_day_price: 600, multi_day_price: 500 },
  { id: "p-002", vessel_id: "v-001", season_name: "Media", season_start: "05-01", season_end: "06-30", half_day_price: 500, full_day_price: 600, multi_day_price: 550 },
  { id: "p-003", vessel_id: "v-001", season_name: "Alta", season_start: "07-01", season_end: "08-31", half_day_price: 600, full_day_price: 800, multi_day_price: 700 },

  // JokerBoat Clubman 30
  { id: "p-004", vessel_id: "v-002", season_name: "Bassa", season_start: "11-01", season_end: "04-30", half_day_price: 600, full_day_price: 800, multi_day_price: 700 },
  { id: "p-005", vessel_id: "v-002", season_name: "Media", season_start: "05-01", season_end: "06-30", half_day_price: 700, full_day_price: 900, multi_day_price: 800 },
  { id: "p-006", vessel_id: "v-002", season_name: "Alta", season_start: "07-01", season_end: "08-31", half_day_price: 900, full_day_price: 1100, multi_day_price: 1000 },

  // JokerBoat Clubman 35
  { id: "p-007", vessel_id: "v-003", season_name: "Bassa", season_start: "11-01", season_end: "04-30", half_day_price: 750, full_day_price: 1000, multi_day_price: 900 },
  { id: "p-008", vessel_id: "v-003", season_name: "Media", season_start: "05-01", season_end: "06-30", half_day_price: 850, full_day_price: 1100, multi_day_price: 1000 },
  { id: "p-009", vessel_id: "v-003", season_name: "Alta", season_start: "07-01", season_end: "08-31", half_day_price: 1100, full_day_price: 1400, multi_day_price: 1200 },

  // Itama Forty
  { id: "p-010", vessel_id: "v-004", season_name: "Bassa", season_start: "11-01", season_end: "04-30", half_day_price: 1000, full_day_price: 1550, multi_day_price: 1400 },
  { id: "p-011", vessel_id: "v-004", season_name: "Media", season_start: "05-01", season_end: "06-30", half_day_price: 1250, full_day_price: 1900, multi_day_price: 1700 },
  { id: "p-012", vessel_id: "v-004", season_name: "Alta", season_start: "07-01", season_end: "08-31", half_day_price: 1550, full_day_price: 2400, multi_day_price: 2100 },

  // SeaBob F5 S
  { id: "p-013", vessel_id: "v-005", season_name: "Bassa", season_start: "11-01", season_end: "04-30", half_day_price: 0, full_day_price: 300, multi_day_price: 250 },
  { id: "p-014", vessel_id: "v-005", season_name: "Media", season_start: "05-01", season_end: "06-30", half_day_price: 0, full_day_price: 400, multi_day_price: 350 },
  { id: "p-015", vessel_id: "v-005", season_name: "Alta", season_start: "07-01", season_end: "08-31", half_day_price: 0, full_day_price: 500, multi_day_price: 450 },
];
