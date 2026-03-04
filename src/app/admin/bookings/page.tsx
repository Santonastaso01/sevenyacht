"use client";
import { useState, useMemo } from "react";
import { useBookingsStore } from "@/lib/store/bookings.store";
import { useVesselsStore } from "@/lib/store/vessels.store";
import { BookingTable } from "@/components/admin/BookingTable";
import { BookingDetailModal } from "@/components/admin/BookingDetailModal";
import { showToast } from "@/components/ui/Toaster";
import { BOOKING_STATUSES } from "@/lib/utils/constants";
import type { Booking, BookingStatus } from "@/lib/types";

export default function AdminBookingsPage() {
  const bookings = useBookingsStore((s) => s.bookings);
  const cancelBooking = useBookingsStore((s) => s.cancelBooking);
  const updateBooking = useBookingsStore((s) => s.updateBooking);
  const vessels = useVesselsStore((s) => s.vessels);
  const getById = useVesselsStore((s) => s.getById);

  const [statusFilter, setStatusFilter] = useState<BookingStatus | "ALL">("ALL");
  const [viewing, setViewing] = useState<Booking | null>(null);

  const filtered = useMemo(() => {
    const sorted = [...bookings].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    if (statusFilter === "ALL") return sorted;
    return sorted.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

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
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-muted text-sm">{filtered.length} booking{filtered.length !== 1 ? "s" : ""}</p>
        <div className="flex items-center gap-2">
          <label className="text-xs uppercase tracking-wider text-muted">Filter:</label>
          <select
            className="bg-white border border-border text-black rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-black transition-colors"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as BookingStatus | "ALL")}
          >
            <option value="ALL">All Statuses</option>
            {BOOKING_STATUSES.map((s) => (
              <option key={s} value={s}>{s.replace("_", " ")}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <BookingTable
          bookings={filtered}
          vessels={vessels}
          onView={setViewing}
          onCancel={handleCancel}
        />
      </div>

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
