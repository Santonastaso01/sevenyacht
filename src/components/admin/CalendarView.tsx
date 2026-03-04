"use client";
import { useMemo } from "react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  parseISO,
  isSameDay,
  isWithinInterval,
  addMonths,
  subMonths,
  getDate,
  isSameMonth,
  isToday,
  differenceInCalendarDays,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Booking, Vessel } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

const STATUS_BG: Record<string, string> = {
  DRAFT: "bg-gray-200",
  PENDING_PAYMENT: "bg-yellow-300",
  CONFIRMED: "bg-emerald-400",
  CANCELLED: "bg-red-300",
  COMPLETED: "bg-blue-300",
};

interface CalendarViewProps {
  vessels: Vessel[];
  bookings: Booking[];
  currentMonth: Date;
  onMonthChange: (d: Date) => void;
  onBookingClick: (b: Booking) => void;
}

export function CalendarView({
  vessels,
  bookings,
  currentMonth,
  onMonthChange,
  onBookingClick,
}: CalendarViewProps) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const bookingsByVessel = useMemo(() => {
    const map = new Map<string, Booking[]>();
    for (const v of vessels) {
      map.set(v.id, []);
    }
    for (const b of bookings) {
      if (b.status === "CANCELLED") continue;
      const bStart = parseISO(b.start_datetime);
      const bEnd = parseISO(b.end_datetime);
      const overlapsMonth =
        isSameMonth(bStart, currentMonth) ||
        isSameMonth(bEnd, currentMonth) ||
        (bStart < monthStart && bEnd > monthEnd);
      if (!overlapsMonth) continue;
      const arr = map.get(b.vessel_id);
      if (arr) arr.push(b);
    }
    return map;
  }, [vessels, bookings, currentMonth, monthStart, monthEnd]);

  function getBookingSpan(booking: Booking) {
    const bStart = parseISO(booking.start_datetime);
    const bEnd = parseISO(booking.end_datetime);
    const clampedStart = bStart < monthStart ? monthStart : bStart;
    const clampedEnd = bEnd > monthEnd ? monthEnd : bEnd;
    const startCol = differenceInCalendarDays(clampedStart, monthStart);
    const span = differenceInCalendarDays(clampedEnd, clampedStart) + 1;
    return { startCol, span: Math.max(span, 1) };
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => onMonthChange(subMonths(currentMonth, 1))}
          className="p-2 rounded-md border border-border hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
        <h2 className="text-lg font-semibold text-black">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <button
          onClick={() => onMonthChange(addMonths(currentMonth, 1))}
          className="p-2 rounded-md border border-border hover:bg-gray-50 transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="border border-border rounded-lg overflow-x-auto">
        <div
          className="min-w-[900px]"
          style={{
            display: "grid",
            gridTemplateColumns: `160px repeat(${days.length}, minmax(28px, 1fr))`,
          }}
        >
          {/* Header row: vessel label column + day numbers */}
          <div className="bg-surface border-b border-r border-border px-3 py-2 text-xs font-medium text-muted sticky left-0 z-10">
            Vessel
          </div>
          {days.map((d) => (
            <div
              key={d.toISOString()}
              className={cn(
                "border-b border-r border-border px-1 py-2 text-center text-xs",
                isToday(d) ? "bg-black text-white font-bold" : "bg-surface text-muted",
                d.getDay() === 0 || d.getDay() === 6 ? "bg-gray-50" : ""
              )}
            >
              <div>{format(d, "EEE").charAt(0)}</div>
              <div className="font-medium">{getDate(d)}</div>
            </div>
          ))}

          {/* One row per vessel */}
          {vessels.map((vessel) => {
            const vBookings = bookingsByVessel.get(vessel.id) ?? [];

            return (
              <div key={vessel.id} className="contents">
                {/* Vessel label */}
                <div className="border-b border-r border-border px-3 py-3 text-sm font-medium text-black truncate sticky left-0 bg-white z-10">
                  {vessel.name}
                </div>
                {/* Day cells for this vessel */}
                {days.map((d) => {
                  const dayBookings = vBookings.filter((b) => {
                    const bStart = parseISO(b.start_datetime);
                    const bEnd = parseISO(b.end_datetime);
                    return isWithinInterval(d, { start: bStart, end: bEnd }) || isSameDay(d, bStart) || isSameDay(d, bEnd);
                  });

                  return (
                    <div
                      key={d.toISOString()}
                      className={cn(
                        "border-b border-r border-border relative min-h-[44px]",
                        isToday(d) ? "bg-gray-50" : "",
                        d.getDay() === 0 || d.getDay() === 6 ? "bg-gray-50/50" : ""
                      )}
                    >
                      {dayBookings.map((b) => {
                        const bStart = parseISO(b.start_datetime);
                        const clampedStart = bStart < monthStart ? monthStart : bStart;
                        const isStart = isSameDay(d, clampedStart);

                        if (!isStart) return null;

                        const { span } = getBookingSpan(b);

                        return (
                          <button
                            key={b.id}
                            onClick={() => onBookingClick(b)}
                            title={`${b.slot_type} — ${b.status}`}
                            className={cn(
                              "absolute top-1 left-0.5 h-[calc(100%-8px)] rounded-sm text-[10px] font-medium text-white px-1 truncate cursor-pointer hover:brightness-90 transition-all z-20",
                              STATUS_BG[b.status] ?? "bg-gray-400"
                            )}
                            style={{
                              width: `calc(${span * 100}% - 4px)`,
                            }}
                          >
                            {b.guests}g
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-muted">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-emerald-400" />
          Confirmed
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-blue-300" />
          Completed
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-yellow-300" />
          Pending Payment
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-gray-200" />
          Draft
        </div>
      </div>
    </div>
  );
}
