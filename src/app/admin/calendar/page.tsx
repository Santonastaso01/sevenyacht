"use client";
import { useState } from "react";
import { useBookingsStore } from "@/lib/store/bookings.store";
import { useVesselsStore } from "@/lib/store/vessels.store";
import { CalendarView } from "@/components/admin/CalendarView";
import { BookingDetailModal } from "@/components/admin/BookingDetailModal";
import { showToast } from "@/components/ui/Toaster";
import type { Booking } from "@/lib/types";

export default function AdminCalendarPage() {
  const bookings = useBookingsStore((s) => s.bookings);
  const cancelBooking = useBookingsStore((s) => s.cancelBooking);
  const updateBooking = useBookingsStore((s) => s.updateBooking);
  const vessels = useVesselsStore((s) => s.vessels);
  const getById = useVesselsStore((s) => s.getById);

  const [currentMonth, setCurrentMonth] = useState(() => {
    const confirmed = bookings.find((b) => b.status === "CONFIRMED" || b.status === "PENDING_PAYMENT");
    if (confirmed) return new Date(confirmed.start_datetime);
    const latest = bookings.length > 0 ? bookings[bookings.length - 1] : null;
    if (latest) return new Date(latest.start_datetime);
    return new Date();
  });
  const [viewing, setViewing] = useState<Booking | null>(null);

  function handleCancel(id: string) {
    if (confirm("Cancel this booking? This will also mark payment as refunded.")) {
      cancelBooking(id);
      showToast("Booking cancelled", "success");
    }
  }

  function handleMarkComplete(id: string) {
    updateBooking(id, { status: "COMPLETED" });
    showToast("Booking marked as completed", "success");
  }

  return (
    <div className="max-w-7xl space-y-6">
      <p className="text-muted text-sm">
        {bookings.filter((b) => b.status !== "CANCELLED").length} active bookings across {vessels.length} vessels
      </p>

      <CalendarView
        vessels={vessels}
        bookings={bookings}
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
        onBookingClick={setViewing}
      />

      <BookingDetailModal
        isOpen={!!viewing}
        onClose={() => setViewing(null)}
        booking={viewing}
        vessel={viewing ? getById(viewing.vessel_id) ?? null : null}
        onCancel={handleCancel}
        onMarkComplete={handleMarkComplete}
      />
    </div>
  );
}
