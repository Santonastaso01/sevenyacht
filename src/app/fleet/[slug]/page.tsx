import { seedVessels } from "@/lib/data/vessels.seed";
import { VesselDetail } from "@/components/fleet/VesselDetail";

export function generateStaticParams() {
  return seedVessels.map((v) => ({ slug: v.slug }));
}

export default function VesselDetailPage({ params }: { params: { slug: string } }) {
  return <VesselDetail slug={params.slug} />;
}
