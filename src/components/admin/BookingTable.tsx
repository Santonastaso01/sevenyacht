"use client";
import type { Booking, Vessel } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate, formatSlotType, formatBookingStatus } from "@/lib/utils/format";
import { STATUS_COLORS, PAYMENT_STATUS_COLORS } from "@/lib/utils/constants";
import { Eye, XCircle } from "lucide-react";

interface BookingTableProps {
  bookings: Booking[];
  vessels: Vessel[];
  onView: (b: Booking) => void;
  onCancel: (id: string) => void;
}

export function BookingTable({ bookings, vessels, onView, onCancel }: BookingTableProps) {
  const vesselName = (id: string) => vessels.find((v) => v.id === id)?.name ?? id;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-border text-muted text-xs uppercase tracking-wider">
            <th className="px-4 py-3">Vessel</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Guests</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Payment</th>
            <th className="px-4 py-3">Total</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {bookings.map((b) => (
            <tr key={b.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-black font-medium">{vesselName(b.vessel_id)}</td>
              <td className="px-4 py-3 text-muted text-xs">{formatDate(b.start_datetime)}</td>
              <td className="px-4 py-3 text-muted">{formatSlotType(b.slot_type)}</td>
              <td className="px-4 py-3 text-muted">{b.guests}</td>
              <td className="px-4 py-3">
                <Badge className={STATUS_COLORS[b.status] ?? ""}>{formatBookingStatus(b.status)}</Badge>
              </td>
              <td className="px-4 py-3">
                <Badge className={PAYMENT_STATUS_COLORS[b.payment_status] ?? ""}>{b.payment_status}</Badge>
              </td>
              <td className="px-4 py-3 text-black">{formatCurrency(b.total_price)}</td>
              <td className="px-4 py-3">
                <div className="flex gap-2 justify-end">
                  <button onClick={() => onView(b)} className="text-muted hover:text-black transition-colors p-1">
                    <Eye size={15} />
                  </button>
                  {b.status !== "CANCELLED" && b.status !== "COMPLETED" && (
                    <button onClick={() => onCancel(b.id)} className="text-muted hover:text-red-600 transition-colors p-1">
                      <XCircle size={15} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
          {bookings.length === 0 && (
            <tr>
              <td colSpan={8} className="px-4 py-8 text-center text-muted">No bookings found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
