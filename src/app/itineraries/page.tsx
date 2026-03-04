"use client";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { MapPin, Clock, Anchor } from "lucide-react";

const tours = [
  {
    id: "1",
    title: "Arcipelago Est",
    subtitle: "Caprera · Cala Coticcio · Cala Napoletana",
    duration: "Full Day",
    distance: "~30 nm",
    highlights: [
      "Cala Coticcio (the \"Tahiti\" of Sardinia)",
      "Cala Napoletana — white sand and crystal water",
      "Isola di Caprera — stunning beaches and seabeds",
      "Cala Garibaldi and the Garibaldi Monument",
      "Cala del Polpo — snorkeling among rocky seabeds",
    ],
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80",
  },
  {
    id: "2",
    title: "Arcipelago Ovest",
    subtitle: "Budelli · Spargi · Razzoli · Santa Maria",
    duration: "Full Day",
    distance: "~35 nm",
    highlights: [
      "Spiaggia Rosa di Budelli (view from the boat)",
      "Cala Corsara at Spargi — the most photographed",
      "Isola di Razzoli and the lighthouse",
      "Cala Santa Maria — anchorage and swim",
      "Santo Stefano and La Maddalena town",
    ],
    image: "https://images.unsplash.com/photo-1559825481-12a05cc00344?w=900&q=80",
  },
  {
    id: "3",
    title: "Costa Smeralda Tour",
    subtitle: "Beaches and coves along the coast",
    duration: "Half Day / Full Day",
    distance: "~15 nm",
    highlights: [
      "Baia di Cala di Volpe",
      "Spiaggia del Principe",
      "Romazzino and its hidden coves",
      "Liscia Ruja — Grande Pevero",
      "Return via Porto Cervo Marina",
    ],
    image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=900&q=80",
  },
  {
    id: "4",
    title: "Night Taxi Boat",
    subtitle: "Transfers to Costa Smeralda nightlife",
    duration: "Evening / Night",
    distance: "On request",
    highlights: [
      "Phi Beach",
      "Niki Beach",
      "Sottovento Club",
      "La Scogliera",
      "La Casitta and Porto Cervo Promenade",
    ],
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=900&q=80",
  },
];

export default function BoatTourPage() {
  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Boat Tour"
          title="Our Excursions"
          subtitle="From the La Maddalena Archipelago to the Costa Smeralda coves — every tour is an adventure."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="group bg-surface border border-border rounded-xl overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-black/5"
            >
              <div className="overflow-hidden aspect-[16/9]">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-black mb-1">{tour.title}</h3>
                <p className="text-muted text-sm mb-4">{tour.subtitle}</p>
                <div className="flex gap-6 text-xs text-muted mb-5">
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={12} />
                    {tour.distance}
                  </span>
                </div>
                <div className="space-y-1.5 mb-6">
                  {tour.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-sm text-muted">
                      <Anchor size={10} className="flex-shrink-0" />
                      {h}
                    </div>
                  ))}
                </div>
                <BookingCTA label="Book Tour" size="sm" className="w-full justify-center" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
