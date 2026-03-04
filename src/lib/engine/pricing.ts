import type { SeasonalPricing, AddOn, SystemConfig, SlotType, PriceBreakdown } from "@/lib/types";
import { differenceInDays, isWithinInterval } from "date-fns";

function isWithinSeason(date: Date, seasonStart: string, seasonEnd: string): boolean {
  const year = date.getFullYear();
  const [startMonth, startDay] = seasonStart.split("-").map(Number);
  const [endMonth, endDay] = seasonEnd.split("-").map(Number);

  const start = new Date(year, startMonth - 1, startDay);
  let end = new Date(year, endMonth - 1, endDay);

  // Handle seasons that cross year boundary
  if (end < start) {
    end = new Date(year + 1, endMonth - 1, endDay);
  }

  return isWithinInterval(date, { start, end });
}

export function calculatePrice(params: {
  vessel_id: string;
  start_date: string;
  end_date: string;
  slot_type: SlotType;
  skipper_required: boolean;
  selected_addons: string[];
  pricing: SeasonalPricing[];
  addons: AddOn[];
  config: SystemConfig;
}): PriceBreakdown {
  const {
    vessel_id, start_date, end_date, slot_type, skipper_required,
    selected_addons, pricing, addons, config,
  } = params;

  const startDateObj = new Date(start_date);

  const applicable = pricing
    .filter((p) => p.vessel_id === vessel_id)
    .find((p) => isWithinSeason(startDateObj, p.season_start, p.season_end));

  if (!applicable) {
    // Fallback to first pricing for vessel
    const fallback = pricing.find((p) => p.vessel_id === vessel_id);
    if (!fallback) throw new Error("No pricing found for vessel");
    return calculatePrice({ ...params, pricing: [{ ...fallback }] });
  }

  const days =
    slot_type === "MULTI_DAY"
      ? Math.max(1, differenceInDays(new Date(end_date), startDateObj))
      : 1;

  const base_price =
    slot_type === "HALF_DAY"
      ? applicable.half_day_price
      : slot_type === "FULL_DAY"
      ? applicable.full_day_price
      : applicable.multi_day_price * days;

  const skipper_fee = skipper_required ? config.skipper_fee_per_day * days : 0;

  const addons_total = selected_addons.reduce((sum, id) => {
    const addon = addons.find((a) => a.id === id);
    if (!addon) return sum;
    return sum + (addon.price_type === "PER_DAY" ? addon.price_value * days : addon.price_value);
  }, 0);

  const subtotal = base_price + skipper_fee + addons_total;
  const deposit = Math.round(subtotal * (config.deposit_percentage / 100));

  return {
    base_price,
    skipper_fee,
    addons_total,
    subtotal,
    deposit,
    total: subtotal,
    days,
    currency: config.currency,
  };
}
