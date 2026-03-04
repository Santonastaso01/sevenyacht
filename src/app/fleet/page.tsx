"use client";
import { useMemo } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { VesselCard } from "@/components/fleet/VesselCard";
import { useVesselsStore, usePricingStore } from "@/lib/store";

const categoryOrder = ["Gommone", "Yacht", "Water Toy"];
const categoryLabels: Record<string, { title: string; subtitle: string }> = {
  Gommone: {
    title: "Gommoni",
    subtitle: "I nostri gommoni veloci da 8 a 10.7 metri. Ideali per raggiungere le cale più belle della Costa Smeralda.",
  },
  Yacht: {
    title: "Yacht",
    subtitle: "Lusso e comfort a bordo del nostro Itama Forty, 13 metri con skipper incluso.",
  },
  "Water Toy": {
    title: "Water Toys",
    subtitle: "Il SeaBob F5 S per esplorare i fondali cristallini della Sardegna.",
  },
};

export default function FleetPage() {
  const allVessels = useVesselsStore((s) => s.vessels);
  const pricing = usePricingStore((s) => s.pricing);
  const vessels = useMemo(() => allVessels.filter((v) => v.active), [allVessels]);

  function getMinPrice(vessel_id: string) {
    const vp = pricing.filter((p) => p.vessel_id === vessel_id);
    if (!vp.length) return undefined;
    const prices = vp.flatMap((p) => [p.half_day_price, p.full_day_price]).filter((x) => x > 0);
    return prices.length ? Math.min(...prices) : undefined;
  }

  const grouped = categoryOrder
    .map((cat) => ({
      category: cat,
      vessels: vessels.filter((v) => v.type === cat),
      ...categoryLabels[cat],
    }))
    .filter((g) => g.vessels.length > 0);

  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Fleet"
          title="The Seven Yacht Collection"
          subtitle="Gommoni, yacht e water toys disponibili a Porto Cervo per noleggio giornaliero o mezza giornata."
        />

        {grouped.map((group) => (
          <div key={group.category} className="mb-20 last:mb-0">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-black">{group.title}</h3>
                <p className="text-muted text-sm mt-1 max-w-xl">{group.subtitle}</p>
              </div>
              <span className="hidden md:block text-muted-light text-xs uppercase tracking-[0.2em]">
                {group.vessels.length} {group.vessels.length === 1 ? "mezzo" : "mezzi"}
              </span>
            </div>
            <div
              className={
                group.vessels.length >= 3
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl"
              }
            >
              {group.vessels.map((vessel) => (
                <VesselCard
                  key={vessel.id}
                  vessel={vessel}
                  minPrice={getMinPrice(vessel.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
