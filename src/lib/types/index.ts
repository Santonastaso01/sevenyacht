export type SlotType = "HALF_DAY" | "FULL_DAY" | "MULTI_DAY";
export type BookingStatus = "DRAFT" | "PENDING_PAYMENT" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
export type PaymentStatus = "UNPAID" | "PAID" | "REFUNDED";
export type PriceType = "FIXED" | "PER_DAY";
export type BookingChannel = "WEB_WIDGET" | "ADMIN";
export type BookingStep =
  | "IDLE"
  | "VESSEL_SELECTION"
  | "DATE_SELECTION"
  | "GUESTS"
  | "EXTRAS"
  | "CONFIRM"
  | "PAYMENT"
  | "DONE";

export interface Vessel {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  capacity_max: number;
  requires_license: boolean;
  active: boolean;
  created_at: string;
  images: string[];
  length_m: number;
  year_built: number;
  features: string[];
  type: string;
  hp?: number;
  speed_knt?: number;
  location?: string;
}

export interface SeasonalPricing {
  id: string;
  vessel_id: string;
  season_name: string;
  season_start: string;
  season_end: string;
  half_day_price: number;
  full_day_price: number;
  multi_day_price: number;
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price_type: PriceType;
  price_value: number;
  active: boolean;
  icon: string;
}

export interface Customer {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  preferred_language: "en" | "it";
  created_at: string;
}

export interface Booking {
  id: string;
  vessel_id: string;
  customer_id: string;
  start_datetime: string;
  end_datetime: string;
  slot_type: SlotType;
  guests: number;
  skipper_required: boolean;
  add_ons: { addon_id: string; name: string; price: number }[];
  status: BookingStatus;
  total_price: number;
  deposit_amount: number;
  payment_status: PaymentStatus;
  stripe_session_id: string | null;
  channel: BookingChannel;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface SystemConfig {
  deposit_percentage: number;
  buffer_hours: number;
  skipper_fee_per_day: number;
  currency: string;
  whatsapp_number: string;
  contact_email: string;
  company_name: string;
  company_address: string;
}

export interface BookingSession {
  step: BookingStep;
  isOpen: boolean;
  vessel_id: string | null;
  start_date: string | null;
  end_date: string | null;
  slot_type: SlotType | null;
  guests: number | null;
  skipper_required: boolean;
  selected_addons: string[];
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  calculated_price: number | null;
  deposit_amount: number | null;
  messages: ChatMessage[];
  error: string | null;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: string;
  interactive?: InteractivePayload;
}

export interface InteractivePayload {
  type:
    | "vessel_select"
    | "date_select"
    | "guest_count"
    | "addon_select"
    | "confirm_summary"
    | "payment";
  data?: unknown;
}

export interface PriceBreakdown {
  base_price: number;
  skipper_fee: number;
  addons_total: number;
  subtotal: number;
  deposit: number;
  total: number;
  days: number;
  currency: string;
}

export interface Itinerary {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  distance: string;
  highlights: string[];
  image: string;
  difficulty: "Easy" | "Moderate" | "Challenging";
}
