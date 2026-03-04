import { HeroSection } from "@/components/home/HeroSection";
import { WhySevenYacht } from "@/components/home/WhySevenYacht";
import { FleetPreview } from "@/components/home/FleetPreview";
import { TaxiBoatCallout } from "@/components/home/TaxiBoatCallout";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhySevenYacht />
      <FleetPreview />
      <TaxiBoatCallout />
      <TestimonialsSection />

      {/* Bottom CTA */}
      <section className="relative min-h-[500px] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1800&q=85"
          alt="Yacht at night"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <h2 className="text-4xl md:text-6xl font-semibold text-white leading-tight max-w-2xl mb-6">
            Your perfect day on the water is just a few clicks away.
          </h2>
          <p className="text-white/70 text-base leading-relaxed max-w-md mb-8">
            The spacious interior is designed for both relaxation and entertainment,
            blending modern elegance with timeless comfort.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-white text-white font-medium text-sm px-7 py-3 rounded-full hover:bg-white/10 transition-colors"
          >
            Book Your Boat Now
          </Link>
        </div>
      </section>
    </>
  );
}
