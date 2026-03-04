"use client";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px]">
      <img
        src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1800&q=85"
        alt="Yacht sailing on blue waters near rocky coastline"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-end pb-20">
        <p className="text-xs uppercase tracking-[0.25em] text-white/80 font-medium mb-5">
          Premium Boat Rentals
        </p>
        <h1 className="text-5xl md:text-7xl font-semibold text-white leading-[1.05] max-w-2xl mb-8">
          Unlock the pure joy of boating adventures.
        </h1>
        <div>
          <Link
            href="/fleet"
            className="inline-flex items-center justify-center bg-white text-black font-medium text-sm px-8 py-3.5 rounded-full hover:bg-gray-100 transition-colors"
          >
            Explore Boats
          </Link>
        </div>
      </div>
    </section>
  );
}
