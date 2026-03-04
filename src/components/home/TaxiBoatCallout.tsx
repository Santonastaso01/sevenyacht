"use client";
import Link from "next/link";

export function TaxiBoatCallout() {
  return (
    <section className="relative min-h-[600px] flex items-center">
      <img
        src="https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=1800&q=85"
        alt="Luxury yacht interior with modern furnishings"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <p className="text-xs uppercase tracking-[0.25em] text-white/70 font-medium mb-5">
          Interior
        </p>
        <h2 className="text-4xl md:text-6xl font-semibold text-white leading-tight max-w-lg mb-6">
          Experience a world of refined luxury.
        </h2>
        <p className="text-white/70 text-base leading-relaxed max-w-md mb-8">
          The spacious interior is designed for both relaxation and entertainment,
          blending modern elegance with timeless comfort.
        </p>
        <Link
          href="/fleet"
          className="inline-flex items-center justify-center border border-white text-white font-medium text-sm px-7 py-3 rounded-full hover:bg-white/10 transition-colors"
        >
          Explore Our Services
        </Link>
      </div>
    </section>
  );
}
