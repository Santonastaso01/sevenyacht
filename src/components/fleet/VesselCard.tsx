"use client";
import Link from "next/link";
import type { Vessel } from "@/lib/types";

interface VesselCardProps {
  vessel: Vessel;
  minPrice?: number;
  index?: number;
}

export function VesselCard({ vessel, minPrice }: VesselCardProps) {
  return (
    <div className="group">
      <div className="bg-surface border border-border rounded-xl overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-black/5">
        <div className="overflow-hidden aspect-[16/10]">
          <img
            src={vessel.images[0]}
            alt={vessel.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="p-5 space-y-3">
          <h3 className="text-lg font-semibold text-black">{vessel.name}</h3>

          <div className="flex flex-wrap gap-1.5">
            {vessel.length_m && (
              <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
                {vessel.length_m}m
              </span>
            )}
            {vessel.hp && (
              <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
                {vessel.hp} HP
              </span>
            )}
            <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
              Up to {vessel.capacity_max}
            </span>
            {vessel.speed_knt && (
              <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
                {vessel.speed_knt} knt
              </span>
            )}
            <span className="text-xs text-muted border border-border rounded-full px-2.5 py-0.5">
              {vessel.type}
            </span>
          </div>

          <p className="text-sm text-muted line-clamp-2">{vessel.short_description}</p>

          {minPrice !== undefined && minPrice > 0 && (
            <p className="text-sm text-black font-medium">
              From &euro;{minPrice.toLocaleString("it-IT")}
            </p>
          )}

          <div className="flex gap-2 pt-1">
            <Link
              href={`/fleet/${vessel.slug}`}
              className="inline-flex items-center justify-center bg-black text-white font-medium text-xs px-5 py-2 rounded-full hover:bg-gray-900 transition-colors"
            >
              View More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
