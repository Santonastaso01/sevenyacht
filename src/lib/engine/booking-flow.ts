import type { BookingStep, BookingSession } from "@/lib/types";

export function getBotResponse(step: BookingStep, context: Partial<BookingSession>): string {
  switch (step) {
    case "VESSEL_SELECTION":
      return "Welcome to SevenYacht. I'll help you plan the perfect charter. Which vessel would you like to book?";
    case "DATE_SELECTION":
      return `Excellent choice! When would you like to depart, and for how long? (Half day, full day, or multiple days?)`;
    case "GUESTS":
      return `Perfect. How many guests will be joining the charter?`;
    case "EXTRAS":
      return `Would you like to add any extras to elevate your experience?`;
    case "CONFIRM":
      return `Here is your booking summary. Please review the details and confirm when you're ready.`;
    case "PAYMENT":
      return `Your booking is confirmed. Please complete the payment to secure your reservation.`;
    case "DONE":
      return `Your reservation is confirmed! A confirmation email has been sent to ${context.customer_email ?? "your address"}. We look forward to welcoming you aboard.`;
    default:
      return "How can I help you today?";
  }
}
