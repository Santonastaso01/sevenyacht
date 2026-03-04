"use client";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Totally inspiring!",
    text: "We rented a boat for my birthday and the experience was flawless. From booking to boarding, everything was seamless — and the boat was stunning.",
    name: "Sophie L.",
    origin: "Paris, France",
  },
  {
    quote: "Luxury is simple",
    text: "I've tried other rental services, but none compare to the comfort and professionalism of Seven Yacht. We truly felt like special VIPs from start to finish.",
    name: "James W.",
    origin: "London, UK",
  },
  {
    quote: "Perfect day out",
    text: "Seven Yacht made it so easy to plan a perfect family day on the water. The staff was helpful, the boat was spotless, and the kids loved every single second.",
    name: "Marco F.",
    origin: "Milano, Italia",
  },
];

const lifestyleImages = [
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&q=80",
  "https://images.unsplash.com/photo-1533760881669-80db4d7b341d?w=600&q=80",
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-muted font-medium mb-4">
            What Our Guests Say
          </p>
          <p className="text-muted text-base leading-relaxed max-w-lg mx-auto">
            Real stories from people who&apos;ve turned moments into memories with Seven Yacht.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((t) => (
            <div key={t.name} className="text-center">
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="text-black fill-black" />
                ))}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">
                &ldquo;{t.quote}&rdquo;
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-6 max-w-xs mx-auto">
                {t.text}
              </p>
              <p className="text-sm font-medium text-black">{t.name}</p>
              <p className="text-xs text-muted">{t.origin}</p>
            </div>
          ))}
        </div>

        {/* Lifestyle images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {lifestyleImages.map((img, i) => (
            <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl">
              <img
                src={img}
                alt={`Lifestyle ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
