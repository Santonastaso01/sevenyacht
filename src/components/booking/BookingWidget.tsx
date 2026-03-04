"use client";
import { useEffect, useRef, useState, useMemo } from "react";
import { X, Anchor, CreditCard, Lock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useBookingSessionStore } from "@/lib/store/booking-session.store";
import { useVesselsStore } from "@/lib/store/vessels.store";
import { usePricingStore } from "@/lib/store/pricing.store";
import { useAddOnsStore } from "@/lib/store/addons.store";
import { useConfigStore } from "@/lib/store/config.store";
import { useBookingsStore } from "@/lib/store/bookings.store";
import { calculatePrice } from "@/lib/engine/pricing";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { SLOT_TYPES } from "@/lib/utils/constants";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils/cn";
import type { SlotType } from "@/lib/types";
import { showToast } from "@/components/ui/Toaster";

export function BookingWidget() {
  const session = useBookingSessionStore();
  const allVessels = useVesselsStore((s) => s.vessels);
  const getById = useVesselsStore((s) => s.getById);
  const pricing = usePricingStore((s) => s.pricing);
  const allAddons = useAddOnsStore((s) => s.addons);
  const config = useConfigStore((s) => s.config);
  const addBooking = useBookingsStore((s) => s.addBooking);

  const vessels = useMemo(() => allVessels.filter((v) => v.active), [allVessels]);
  const addons = useMemo(() => allAddons.filter((a) => a.active), [allAddons]);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const selectedVessel = session.vessel_id ? getById(session.vessel_id) : null;

  useEffect(() => {
    if (session.isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [session.isOpen]);

  function handleClose() {
    session.closeWidget();
  }

  function handleProcessPayment() {
    if (!session.vessel_id || !session.start_date || !session.end_date || !session.slot_type) return;
    if (!session.customer_name || !session.customer_email || !session.customer_phone) return;
    if (!cardNumber || !cardExpiry || !cardCvc) return;

    setIsProcessingPayment(true);

    setTimeout(() => {
      let pb;
      try {
        pb = calculatePrice({
          vessel_id: session.vessel_id!,
          start_date: session.start_date!,
          end_date: session.end_date!,
          slot_type: session.slot_type!,
          skipper_required: session.skipper_required,
          selected_addons: session.selected_addons,
          pricing,
          addons,
          config,
        });
      } catch {
        setIsProcessingPayment(false);
        session.setError("Unable to calculate price. Please try again.");
        return;
      }

      const addonDetails = session.selected_addons.map((id) => {
        const addon = addons.find((a) => a.id === id);
        const days = pb.days;
        return addon
          ? {
              addon_id: id,
              name: addon.name,
              price: addon.price_type === "PER_DAY" ? addon.price_value * days : addon.price_value,
            }
          : null;
      }).filter(Boolean) as { addon_id: string; name: string; price: number }[];

      addBooking({
        vessel_id: session.vessel_id!,
        customer_id: crypto.randomUUID(),
        start_datetime: session.start_date!,
        end_datetime: session.end_date!,
        slot_type: session.slot_type!,
        guests: session.guests ?? 1,
        skipper_required: session.skipper_required,
        add_ons: addonDetails,
        status: "CONFIRMED",
        total_price: pb.total,
        deposit_amount: pb.deposit,
        payment_status: "PAID",
        stripe_session_id: `mock_cs_${Date.now()}`,
        channel: "WEB_WIDGET",
        notes: "",
      });

      setIsProcessingPayment(false);
      session.advanceTo("DONE");
      showToast(`Booking confirmed! Confirmation sent to ${session.customer_email}`, "success");
    }, 3000);
  }

  const stepOrder: Array<typeof session.step> = [
    "VESSEL_SELECTION",
    "DATE_SELECTION",
    "GUESTS",
    "EXTRAS",
    "CONFIRM",
    "PAYMENT",
    "DONE",
  ];

  const currentStepIndex = stepOrder.indexOf(session.step);

  const priceBreakdown = (() => {
    if (
      !session.vessel_id ||
      !session.start_date ||
      !session.end_date ||
      !session.slot_type
    )
      return null;
    try {
      return calculatePrice({
        vessel_id: session.vessel_id,
        start_date: session.start_date,
        end_date: session.end_date,
        slot_type: session.slot_type,
        skipper_required: session.skipper_required,
        selected_addons: session.selected_addons,
        pricing,
        addons,
        config,
      });
    } catch {
      return null;
    }
  })();

  return (
    <AnimatePresence>
      {session.isOpen && (
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center"
      onClick={(e) => e.target === overlayRef.current && handleClose()}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative bg-white border border-border rounded-2xl shadow-2xl w-full sm:max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-2">
            <Anchor size={18} className="text-black" />
            <span className="text-lg font-semibold text-black">Book Your Charter</span>
          </div>
          <button onClick={handleClose} className="text-muted hover:text-black transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Progress bar */}
        {session.step !== "DONE" && (
          <div className="px-6 py-3 border-b border-border flex-shrink-0">
            <div className="flex gap-1">
              {stepOrder.slice(0, -1).map((s, i) => (
                <div
                  key={s}
                  className={cn(
                    "h-1 rounded-full flex-1 transition-colors",
                    i <= currentStepIndex - 1 ? "bg-black" : "bg-border"
                  )}
                />
              ))}
            </div>
            <p className="text-xs text-muted mt-2 uppercase tracking-wider">
              {session.step === "VESSEL_SELECTION" && "Step 1: Choose Your Vessel"}
              {session.step === "DATE_SELECTION" && "Step 2: Select Dates"}
              {session.step === "GUESTS" && "Step 3: Guest Count"}
              {session.step === "EXTRAS" && "Step 4: Add Extras"}
              {session.step === "CONFIRM" && "Step 5: Confirm Booking"}
              {session.step === "PAYMENT" && "Step 6: Payment"}
            </p>
          </div>
        )}

        {/* Scrollable content area */}
        <div className="overflow-y-auto flex-1 p-6">
          {/* VESSEL_SELECTION */}
          {session.step === "VESSEL_SELECTION" && (
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-black">Which vessel would you like?</h3>
              <div className="space-y-3">
                {vessels.map((vessel) => (
                  <button
                    key={vessel.id}
                    className={cn(
                      "w-full text-left flex gap-4 p-4 rounded-xl border transition-all",
                      session.vessel_id === vessel.id
                        ? "border-black bg-surface"
                        : "border-border hover:border-black/30"
                    )}
                    onClick={() => {
                      session.setVessel(vessel.id);
                      session.advanceTo("DATE_SELECTION");
                    }}
                  >
                    <img
                      src={vessel.images[0]}
                      alt={vessel.name}
                      className="w-20 h-16 object-cover rounded-md flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-lg font-semibold text-black">{vessel.name}</p>
                        <span className="text-xs text-muted">{vessel.type}</span>
                      </div>
                      <p className="text-muted text-sm line-clamp-2">{vessel.short_description}</p>
                      <p className="text-xs text-muted mt-1">Up to {vessel.capacity_max} guests</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DATE_SELECTION */}
          {session.step === "DATE_SELECTION" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-black">When would you like to depart?</h3>
              {selectedVessel && (
                <div className="flex items-center gap-3 p-3 bg-surface rounded-xl border border-border">
                  <img
                    src={selectedVessel.images[0]}
                    alt={selectedVessel.name}
                    className="w-14 h-10 object-cover rounded"
                  />
                  <p className="text-black font-semibold">{selectedVessel.name}</p>
                </div>
              )}
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted font-medium mb-1.5 block">
                    Charter Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {SLOT_TYPES.map((s) => (
                      <button
                        key={s.value}
                        className={cn(
                          "py-2.5 px-3 text-xs rounded-lg border transition-all text-center",
                          session.slot_type === s.value
                            ? "border-black bg-black text-white"
                            : "border-border text-muted hover:border-black/30"
                        )}
                        onClick={() =>
                          session.setDates(
                            session.start_date ?? "",
                            session.end_date ?? "",
                            s.value as SlotType
                          )
                        }
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted font-medium mb-1.5 block">
                      Departure Date
                    </label>
                    <input
                      type="date"
                      className="w-full bg-white border border-border text-black rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
                      value={session.start_date?.split("T")[0] ?? ""}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => {
                        const val = e.target.value;
                        const start = val ? `${val}T09:00:00` : "";
                        const end = session.slot_type === "MULTI_DAY" && session.end_date
                          ? session.end_date
                          : start
                            ? (session.slot_type === "HALF_DAY"
                              ? `${val}T13:00:00`
                              : `${val}T17:00:00`)
                            : "";
                        session.setDates(start, end, session.slot_type ?? "FULL_DAY");
                      }}
                    />
                  </div>
                  {session.slot_type === "MULTI_DAY" && (
                    <div>
                      <label className="text-sm text-muted font-medium mb-1.5 block">
                        Return Date
                      </label>
                      <input
                        type="date"
                        className="w-full bg-white border border-border text-black rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
                        value={session.end_date?.split("T")[0] ?? ""}
                        min={session.start_date?.split("T")[0] ?? ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          session.setDates(
                            session.start_date ?? "",
                            val ? `${val}T17:00:00` : "",
                            "MULTI_DAY"
                          );
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="ghost" size="sm" onClick={() => session.advanceTo("VESSEL_SELECTION")}>
                  Back
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  disabled={
                    !session.start_date ||
                    !session.slot_type ||
                    (session.slot_type === "MULTI_DAY" && !session.end_date)
                  }
                  onClick={() => session.advanceTo("GUESTS")}
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* GUESTS */}
          {session.step === "GUESTS" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-black">How many guests?</h3>
              <div>
                <label className="text-sm text-muted font-medium mb-3 block">
                  Number of Guests (max {selectedVessel?.capacity_max ?? 12})
                </label>
                <div className="flex items-center gap-4">
                  <button
                    className="w-10 h-10 rounded-full border border-border text-black hover:border-black transition-colors flex items-center justify-center text-xl"
                    onClick={() => session.setGuests(Math.max(1, (session.guests ?? 1) - 1))}
                  >
                    −
                  </button>
                  <span className="text-4xl font-semibold text-black w-12 text-center">
                    {session.guests ?? 1}
                  </span>
                  <button
                    className="w-10 h-10 rounded-full border border-border text-black hover:border-black transition-colors flex items-center justify-center text-xl"
                    onClick={() =>
                      session.setGuests(
                        Math.min(
                          selectedVessel?.capacity_max ?? 12,
                          (session.guests ?? 1) + 1
                        )
                      )
                    }
                  >
                    +
                  </button>
                </div>
              </div>
              {selectedVessel?.requires_license && (
                <div className="flex items-start gap-3 p-4 bg-surface rounded-xl border border-border">
                  <input
                    type="checkbox"
                    id="skipper"
                    className="mt-0.5 accent-black"
                    checked={session.skipper_required}
                    onChange={(e) => session.toggleSkipper(e.target.checked)}
                  />
                  <label htmlFor="skipper" className="text-sm text-muted cursor-pointer">
                    <span className="text-black font-medium">Add Professional Skipper</span>
                    <br />
                    Required for Libeccio unless you hold a valid nautical license.
                    <span className="font-medium"> +&euro;{config.skipper_fee_per_day}/day</span>
                  </label>
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <Button variant="ghost" size="sm" onClick={() => session.advanceTo("DATE_SELECTION")}>
                  Back
                </Button>
                <Button size="sm" className="flex-1" onClick={() => session.advanceTo("EXTRAS")}>
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* EXTRAS */}
          {session.step === "EXTRAS" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-black">Enhance your experience</h3>
              <div className="space-y-3">
                {addons.map((addon) => {
                  const isSelected = session.selected_addons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      className={cn(
                        "w-full text-left p-4 rounded-xl border transition-all",
                        isSelected
                          ? "border-black bg-surface"
                          : "border-border hover:border-black/30"
                      )}
                      onClick={() => session.toggleAddon(addon.id)}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <p className="text-black font-medium text-sm">{addon.name}</p>
                          <p className="text-muted text-xs mt-0.5">{addon.description}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-black text-sm font-medium">
                            {formatCurrency(addon.price_value)}
                          </p>
                          <p className="text-muted text-xs">
                            {addon.price_type === "PER_DAY" ? "/day" : "fixed"}
                          </p>
                        </div>
                        <div
                          className={cn(
                            "w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 mt-0.5",
                            isSelected ? "border-black bg-black" : "border-border"
                          )}
                        >
                          {isSelected && (
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              {priceBreakdown && (
                <div className="bg-surface rounded-xl border border-border p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Base charter</span>
                    <span className="text-black">{formatCurrency(priceBreakdown.base_price)}</span>
                  </div>
                  {priceBreakdown.skipper_fee > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Skipper</span>
                      <span className="text-black">{formatCurrency(priceBreakdown.skipper_fee)}</span>
                    </div>
                  )}
                  {priceBreakdown.addons_total > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Add-ons</span>
                      <span className="text-black">{formatCurrency(priceBreakdown.addons_total)}</span>
                    </div>
                  )}
                  <div className="border-t border-border pt-2 flex justify-between">
                    <span className="text-black font-medium">Total</span>
                    <span className="text-black font-semibold">{formatCurrency(priceBreakdown.total)}</span>
                  </div>
                  <p className="text-xs text-muted">
                    Deposit due now: {formatCurrency(priceBreakdown.deposit)} ({config.deposit_percentage}%)
                  </p>
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <Button variant="ghost" size="sm" onClick={() => session.advanceTo("GUESTS")}>
                  Back
                </Button>
                <Button size="sm" className="flex-1" onClick={() => session.advanceTo("CONFIRM")}>
                  Review Booking
                </Button>
              </div>
            </div>
          )}

          {/* CONFIRM */}
          {session.step === "CONFIRM" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-black">Review & Confirm</h3>

              <div className="bg-surface rounded-xl border border-border divide-y divide-border">
                <div className="p-4 flex gap-3">
                  {selectedVessel && (
                    <img
                      src={selectedVessel.images[0]}
                      alt={selectedVessel.name}
                      className="w-16 h-12 object-cover rounded"
                    />
                  )}
                  <div>
                    <p className="text-black font-semibold text-lg">{selectedVessel?.name}</p>
                    <p className="text-muted text-xs">{selectedVessel?.type}</p>
                  </div>
                </div>
                <div className="p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Departure</span>
                    <span className="text-black">{session.start_date ? formatDate(session.start_date) : "—"}</span>
                  </div>
                  {session.slot_type === "MULTI_DAY" && session.end_date && (
                    <div className="flex justify-between">
                      <span className="text-muted">Return</span>
                      <span className="text-black">{formatDate(session.end_date)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted">Charter type</span>
                    <span className="text-black">
                      {SLOT_TYPES.find((s) => s.value === session.slot_type)?.label ?? session.slot_type}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Guests</span>
                    <span className="text-black">{session.guests}</span>
                  </div>
                  {session.skipper_required && (
                    <div className="flex justify-between">
                      <span className="text-muted">Skipper</span>
                      <span className="text-emerald-600">Included</span>
                    </div>
                  )}
                  {session.selected_addons.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted">Add-ons</span>
                      <span className="text-black">{session.selected_addons.length} selected</span>
                    </div>
                  )}
                </div>
                {priceBreakdown && (
                  <div className="p-4 space-y-1.5 text-sm">
                    <div className="flex justify-between font-medium">
                      <span className="text-black">Total</span>
                      <span className="text-black font-semibold">{formatCurrency(priceBreakdown.total)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted">Deposit ({config.deposit_percentage}%)</span>
                      <span className="text-black">{formatCurrency(priceBreakdown.deposit)}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-black">Your Details</h4>
                <Input
                  label="Full Name"
                  placeholder="John Smith"
                  value={session.customer_name ?? ""}
                  onChange={(e) =>
                    session.setCustomerInfo(
                      e.target.value,
                      session.customer_email ?? "",
                      session.customer_phone ?? ""
                    )
                  }
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  value={session.customer_email ?? ""}
                  onChange={(e) =>
                    session.setCustomerInfo(
                      session.customer_name ?? "",
                      e.target.value,
                      session.customer_phone ?? ""
                    )
                  }
                  required
                />
                <Input
                  label="Phone / WhatsApp"
                  type="tel"
                  placeholder="+1 234 567 890"
                  value={session.customer_phone ?? ""}
                  onChange={(e) =>
                    session.setCustomerInfo(
                      session.customer_name ?? "",
                      session.customer_email ?? "",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              {session.error && (
                <p className="text-sm text-red-500">{session.error}</p>
              )}

              <div className="flex gap-3 pt-2">
                <Button variant="ghost" size="sm" onClick={() => session.advanceTo("EXTRAS")}>
                  Back
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  disabled={
                    !session.customer_name ||
                    !session.customer_email ||
                    !session.customer_phone
                  }
                  onClick={() => session.advanceTo("PAYMENT")}
                >
                  Proceed to Payment
                </Button>
              </div>
            </div>
          )}

          {/* PAYMENT */}
          {session.step === "PAYMENT" && (
            <div className="space-y-6">
              {isProcessingPayment ? (
                <div className="text-center py-12 space-y-6">
                  <div className="w-16 h-16 rounded-full border-2 border-border border-t-black animate-spin mx-auto" />
                  <div>
                    <h3 className="text-2xl font-semibold text-black">Processing Payment</h3>
                    <p className="text-muted text-sm mt-2">
                      Securing your reservation...
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-semibold text-black">Payment Details</h3>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Lock size={12} />
                    <span>Secure payment — your card details are encrypted</span>
                  </div>

                  {priceBreakdown && (
                    <div className="bg-surface rounded-xl border border-border p-4 flex justify-between items-center">
                      <span className="text-muted text-sm">Deposit due now</span>
                      <span className="text-black font-semibold text-2xl">{formatCurrency(priceBreakdown.deposit)}</span>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted font-medium mb-1.5 block">
                        Card Number
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="4242 4242 4242 4242"
                          maxLength={19}
                          className="w-full bg-white border border-border text-black rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors pr-10"
                          value={cardNumber}
                          onChange={(e) => {
                            const v = e.target.value.replace(/\D/g, "").slice(0, 16);
                            setCardNumber(v.replace(/(\d{4})(?=\d)/g, "$1 "));
                          }}
                        />
                        <CreditCard size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-muted font-medium mb-1.5 block">
                          Expiry
                        </label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          maxLength={7}
                          className="w-full bg-white border border-border text-black rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
                          value={cardExpiry}
                          onChange={(e) => {
                            let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                            if (v.length >= 3) v = v.slice(0, 2) + " / " + v.slice(2);
                            setCardExpiry(v);
                          }}
                        />
                      </div>
                      <div>
                        <label className="text-sm text-muted font-medium mb-1.5 block">
                          CVC
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          maxLength={3}
                          className="w-full bg-white border border-border text-black rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 3))}
                        />
                      </div>
                    </div>
                  </div>

                  {session.error && (
                    <p className="text-sm text-red-500">{session.error}</p>
                  )}

                  <div className="flex gap-3 pt-2">
                    <Button variant="ghost" size="sm" onClick={() => session.advanceTo("CONFIRM")}>
                      Back
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1"
                      disabled={cardNumber.replace(/\s/g, "").length < 16 || cardExpiry.length < 7 || cardCvc.length < 3}
                      onClick={handleProcessPayment}
                    >
                      Pay {priceBreakdown ? formatCurrency(priceBreakdown.deposit) : "Deposit"}
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* DONE */}
          {session.step === "DONE" && (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center mx-auto">
                <Anchor size={28} className="text-black" />
              </div>
              <h3 className="text-3xl font-semibold text-black">Booking Confirmed!</h3>
              <p className="text-muted text-base">
                Thank you, {session.customer_name?.split(" ")[0]}! We&apos;ve sent a confirmation to{" "}
                <span className="text-black font-medium">{session.customer_email}</span>.
              </p>
              <p className="text-muted text-sm">
                Your skipper will contact you via WhatsApp 24 hours before departure.
              </p>
              <div className="flex gap-3 justify-center pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    session.resetSession();
                    session.closeWidget();
                  }}
                >
                  Close
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    session.resetSession();
                  }}
                >
                  Book Another
                </Button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
