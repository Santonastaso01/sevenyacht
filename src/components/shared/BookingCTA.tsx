"use client";
import { Button } from "@/components/ui/Button";
import { useBookingSessionStore } from "@/lib/store";

interface BookingCTAProps {
  vesselId?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "outline";
  className?: string;
}

export function BookingCTA({
  vesselId,
  label = "Book Now",
  size = "md",
  variant = "primary",
  className,
}: BookingCTAProps) {
  const openWidget = useBookingSessionStore((s) => s.openWidget);
  return (
    <Button variant={variant} size={size} className={className} onClick={() => openWidget(vesselId)}>
      {label}
    </Button>
  );
}
