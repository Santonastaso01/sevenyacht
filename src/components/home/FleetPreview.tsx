"use client";
import Link from "next/link";
import { seedVessels } from "@/lib/data/seed";

export function FleetPreview() {
  const vessels = seedVessels.filter((v) => v.active).slice(0, 3);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted font-medium mb-4">
              Discover Our Boats
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold text-black leading-tight">
              Find the perfect boat for<br />your next escape.
            </h2>
          </div>
          <Link
            href="/fleet"
            className="inline-flex items-center justify-center border border-black text-black font-medium text-sm px-7 py-3 rounded-full hover:bg-black/5 transition-colors flex-shrink-0"
          >
            View All Boats
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {vessels.map((vessel) => (
            <div key={vessel.id} className="group">
              <div className="bg-surface rounded-xl overflow-hidden border border-border">
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src={vessel.images[0]}
                    alt={vessel.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-black mb-2">{vessel.name}</h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {vessel.length_m && (
                      <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
                        {vessel.length_m}m
                      </span>
                    )}
                    {vessel.speed_knt && (
                      <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
                        {vessel.speed_knt} knots
                      </span>
                    )}
                    <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
                      Up to {vessel.capacity_max}
                    </span>
                    <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
                      {vessel.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-2">
                    {vessel.short_description}
                  </p>
                  <Link
                    href={`/fleet/${vessel.slug}`}
                    className="inline-flex items-center justify-center bg-black text-white font-medium text-xs px-5 py-2 rounded-full hover:bg-gray-900 transition-colors"
                  >
                    View More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
