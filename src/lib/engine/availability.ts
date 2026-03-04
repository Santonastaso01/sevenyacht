import type { Booking, SystemConfig } from "@/lib/types";
import { eachDayOfInterval } from "date-fns";

export function isAvailable(params: {
  vessel_id: string;
  start_datetime: string;
  end_datetime: string;
  bookings: Booking[];
  config: SystemConfig;
  exclude_booking_id?: string;
}): boolean {
  const { vessel_id, start_datetime, end_datetime, bookings, config, exclude_booking_id } = params;
  const newStart = new Date(start_datetime).getTime();
  const newEnd = new Date(end_datetime).getTime();
  const buffer = config.buffer_hours * 60 * 60 * 1000;

  return !bookings.some((b) => {
    if (b.vessel_id !== vessel_id) return false;
    if (b.status === "CANCELLED") return false;
    if (b.id === exclude_booking_id) return false;

    const existStart = new Date(b.start_datetime).getTime() - buffer;
    const existEnd = new Date(b.end_datetime).getTime() + buffer;

    return newStart < existEnd && newEnd > existStart;
  });
}

export function getUnavailableDates(vessel_id: string, bookings: Booking[]): Date[] {
  return bookings
    .filter((b) => b.vessel_id === vessel_id && b.status !== "CANCELLED")
    .flatMap((b) =>
      eachDayOfInterval({
        start: new Date(b.start_datetime),
        end: new Date(b.end_datetime),
      })
    );
}
