"use client";
import { Check, ChevronLeft, Gauge, Users, Ruler, Zap } from "lucide-react";
import Link from "next/link";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { useVesselsStore } from "@/lib/store/vessels.store";
import { usePricingStore } from "@/lib/store/pricing.store";
import { formatCurrency } from "@/lib/utils/format";

export function VesselDetail({ slug }: { slug: string }) {
  const vessel = useVesselsStore((s) => s.vessels.find((v) => v.slug === slug));
  const allPricing = usePricingStore((s) => s.pricing);

  if (!vessel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Vessel not found.</p>
      </div>
    );
  }

  const pricing = allPricing.filter((p) => p.vessel_id === vessel.id);

  const heroSpecs = [
    { icon: Ruler, label: "Length", value: `${vessel.length_m}m` },
    ...(vessel.hp ? [{ icon: Zap, label: "Power", value: `${vessel.hp} HP` }] : []),
    { icon: Users, label: "Guests", value: `${vessel.capacity_max}` },
    ...(vessel.speed_knt ? [{ icon: Gauge, label: "Speed", value: `${vessel.speed_knt} Knt` }] : []),
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-[55vh] md:h-[65vh]">
        <img src={vessel.images[0]} alt={vessel.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-8 max-w-7xl mx-auto pb-12">
          <Link
            href="/fleet"
            className="inline-flex items-center gap-1.5 text-white/60 hover:text-white text-sm mb-6 transition-colors"
          >
            <ChevronLeft size={15} /> All Boats
          </Link>
          <p className="text-white/60 text-xs uppercase tracking-[0.2em] mb-3">{vessel.type}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white">{vessel.name}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="bg-surface border border-border rounded-xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 mb-16">
          {heroSpecs.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon size={16} className="text-muted mx-auto mb-2" />
              <p className="text-3xl font-semibold text-black">{s.value}</p>
              <p className="text-muted text-xs uppercase tracking-[0.15em] mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
          <div className="lg:col-span-3 space-y-14">
            <div>
              <h2 className="text-2xl font-semibold text-black mb-4">{vessel.name}</h2>
              <p className="text-muted leading-relaxed text-base">{vessel.description}</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-black mb-5">Equipment</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vessel.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 text-sm text-muted">
                    <Check size={12} className="text-black flex-shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {vessel.images.length > 1 && (
              <div>
                <h3 className="text-xl font-semibold text-black mb-5">Gallery</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {vessel.images.slice(1).map((img, i) => (
                    <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden">
                      <img
                        src={img}
                        alt={`${vessel.name} ${i + 2}`}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 bg-surface border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold text-black mb-5">Rental Rates</h3>

              {pricing.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left text-muted text-xs uppercase tracking-wider pb-3 pr-3" />
                        {pricing.map((p) => (
                          <th
                            key={p.id}
                            className="text-center text-muted text-xs uppercase tracking-wider pb-3 px-2"
                          >
                            {p.season_name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="text-muted">
                      {[
                        { label: "Half Day", key: "half_day_price" as const },
                        { label: "Full Day", key: "full_day_price" as const },
                        { label: "Multi-day / day", key: "multi_day_price" as const },
                      ].map((row) => (
                        <tr key={row.key} className="border-b border-border/50">
                          <td className="py-3.5 pr-3 text-xs text-muted whitespace-nowrap">{row.label}</td>
                          {pricing.map((p) => {
                            const val = p[row.key];
                            return (
                              <td key={p.id} className="py-3.5 px-2 text-center">
                                {val > 0 ? (
                                  <span className="text-black font-medium">{formatCurrency(val)}</span>
                                ) : (
                                  <span className="text-muted-light">&mdash;</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="mt-6 space-y-3">
                {vessel.requires_license && (
                  <p className="text-xs text-muted">
                    Skipper included in the price for this vessel.
                  </p>
                )}
                <p className="text-xs text-muted-light">
                  Fuel excluded. Prices include VAT.
                </p>
                <BookingCTA
                  vesselId={vessel.id}
                  label={`Book ${vessel.name}`}
                  size="md"
                  className="w-full justify-center"
                />
                <a
                  href="https://wa.me/393479254653"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-muted hover:text-black text-sm transition-colors"
                >
                  Ask via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
