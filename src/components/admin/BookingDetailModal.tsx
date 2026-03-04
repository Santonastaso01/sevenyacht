"use client";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { Booking, Vessel } from "@/lib/types";
import { formatCurrency, formatDateTime, formatSlotType, formatBookingStatus } from "@/lib/utils/format";
import { STATUS_COLORS, PAYMENT_STATUS_COLORS } from "@/lib/utils/constants";

interface BookingDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  vessel: Vessel | null;
  onCancel: (id: string) => void;
  onMarkComplete: (id: string) => void;
}

export function BookingDetailModal({ isOpen, onClose, booking, vessel, onCancel, onMarkComplete }: BookingDetailModalProps) {
  if (!booking) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Booking Details" size="lg">
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <Badge className={STATUS_COLORS[booking.status] ?? ""}>
            {formatBookingStatus(booking.status)}
          </Badge>
          <Badge className={PAYMENT_STATUS_COLORS[booking.payment_status] ?? ""}>
            {booking.payment_status}
          </Badge>
          <span className="text-xs text-muted font-mono ml-auto">{booking.id}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Vessel</p>
            <p className="text-black">{vessel?.name ?? booking.vessel_id}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Charter Type</p>
            <p className="text-black">{formatSlotType(booking.slot_type)}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Departure</p>
            <p className="text-black">{formatDateTime(booking.start_datetime)}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Return</p>
            <p className="text-black">{formatDateTime(booking.end_datetime)}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Guests</p>
            <p className="text-black">{booking.guests}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Skipper</p>
            <p className="text-black">{booking.skipper_required ? "Yes" : "No"}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Total</p>
            <p className="text-black font-semibold">{formatCurrency(booking.total_price)}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Deposit</p>
            <p className="text-black">{formatCurrency(booking.deposit_amount)}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Channel</p>
            <p className="text-black">{booking.channel}</p>
          </div>
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Stripe Session</p>
            <p className="text-black font-mono text-xs">{booking.stripe_session_id ?? "—"}</p>
          </div>
        </div>

        {booking.add_ons.length > 0 && (
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-2">Add-ons</p>
            <div className="space-y-1">
              {booking.add_ons.map((a) => (
                <div key={a.addon_id} className="flex justify-between text-sm">
                  <span className="text-muted">{a.name}</span>
                  <span className="text-black">{formatCurrency(a.price)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {booking.notes && (
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Notes</p>
            <p className="text-muted text-sm">{booking.notes}</p>
          </div>
        )}

        <div className="text-xs text-muted">
          Created: {formatDateTime(booking.created_at)} · Updated: {formatDateTime(booking.updated_at)}
        </div>

        <div className="flex gap-3 pt-2 border-t border-border">
          {booking.status === "CONFIRMED" && (
            <Button variant="outline" size="sm" onClick={() => { onMarkComplete(booking.id); onClose(); }}>
              Mark Complete
            </Button>
          )}
          {booking.status !== "CANCELLED" && booking.status !== "COMPLETED" && (
            <Button variant="danger" size="sm" onClick={() => { onCancel(booking.id); onClose(); }}>
              Cancel Booking
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onClose} className="ml-auto">
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}
