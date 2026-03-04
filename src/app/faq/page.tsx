"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const faqs = [
  {
    q: "How do I book a yacht?",
    a: "You can book directly through our website using the booking widget, or contact us via WhatsApp for personalized assistance. We respond within 2 hours.",
  },
  {
    q: "Do I need a boating license to rent?",
    a: "For our smaller boats (up to 40 HP within 6 nautical miles), no license is required. For larger vessels or if you prefer, a professional skipper is available at €150/day. The Itama Forty always includes a skipper.",
  },
  {
    q: "What's included in the rental price?",
    a: "The rental includes the boat, snorkeling equipment, a cooler, and basic safety gear. Fuel is calculated separately based on consumption. Optional add-ons include catering, photography, and champagne packages.",
  },
  {
    q: "How many people can join the trip?",
    a: "Capacity varies by vessel — from 6 to 12 guests depending on the boat. Our Itama Forty accommodates up to 12 guests in premium comfort. Contact us for group bookings.",
  },
  {
    q: "What happens in case of bad weather?",
    a: "Safety is our priority. If weather conditions don't allow navigation, we'll offer an alternative date or a full refund. We notify you at least 24 hours in advance.",
  },
  {
    q: "Can I bring food and drinks on board?",
    a: "Of course. There's a cooler on board to keep provisions fresh. We also offer a catering service with local Sardinian products (€180) and a Champagne Welcome package (€120).",
  },
  {
    q: "Can I choose my own itinerary?",
    a: "Yes, the itinerary is fully customizable. The skipper will recommend the best coves based on weather and wind conditions. The most popular routes are the East Archipelago (Caprera, Cala Coticcio) and West Archipelago (Budelli, Spargi).",
  },
  {
    q: "How does the Taxi Boat service work?",
    a: "Our taxi boat service runs 24/7 for transfers between Porto Cervo and the coast's hotspots (Phi Beach, Niki Beach, Sottovento, La Scogliera). Call or WhatsApp us for availability and prices.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        className="w-full text-left py-5 flex items-center justify-between gap-4"
        onClick={() => setOpen(!open)}
      >
        <span className="text-base font-medium text-black">{q}</span>
        <ChevronDown
          size={18}
          className={cn(
            "text-muted flex-shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-200",
          open ? "max-h-96 pb-5" : "max-h-0"
        )}
      >
        <p className="text-muted text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left column */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted font-medium mb-4">
              Frequently Asked Questions
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold text-black leading-tight mb-8">
              Embark on a flawless yacht charter adventure.
            </h1>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-black text-white font-medium text-sm px-7 py-3 rounded-full hover:bg-gray-900 transition-colors"
            >
              Find More Answers
            </Link>
          </div>

          {/* Right column — accordion */}
          <div>
            {faqs.map((faq) => (
              <FaqItem key={faq.q} {...faq} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
