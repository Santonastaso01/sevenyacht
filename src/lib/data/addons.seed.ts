import type { AddOn } from "@/lib/types";

export const seedAddOns: AddOn[] = [
  {
    id: "a-001",
    name: "Skipper Professionista",
    description: "Skipper con patente nautica per navigazione sicura e conoscenza delle cale migliori",
    price_type: "PER_DAY",
    price_value: 150,
    active: true,
    icon: "Anchor",
  },
  {
    id: "a-002",
    name: "Pacchetto Catering",
    description: "Taglieri di salumi e formaggi sardi, frutta di stagione e 2 bottiglie di vino locale",
    price_type: "FIXED",
    price_value: 180,
    active: true,
    icon: "UtensilsCrossed",
  },
  {
    id: "a-003",
    name: "SeaBob Rental",
    description: "Aggiungi un SeaBob F5 S al tuo noleggio per esplorare i fondali della Costa Smeralda",
    price_type: "PER_DAY",
    price_value: 300,
    active: true,
    icon: "Waves",
  },
  {
    id: "a-004",
    name: "Champagne Welcome",
    description: "Bottiglia di Champagne e composizione floreale per un benvenuto speciale a bordo",
    price_type: "FIXED",
    price_value: 120,
    active: true,
    icon: "Sparkles",
  },
  {
    id: "a-005",
    name: "Fotografia Subacquea",
    description: "GoPro package con sessione drone aereo da 1 ora e highlights editati",
    price_type: "FIXED",
    price_value: 250,
    active: true,
    icon: "Camera",
  },
];
