export const PRICING = {
  basePerToteWeek: 4.5,
  deliveryFee: 35,
  freeDeliveryMinTotes: 20,
  dolly: 15,
  labels: 8,
  ozonePremium: 0.75,
  smokeFreeBay: 25,
  minTotes: 10,
  maxTotes: 120,
};

export const PACKAGES = [
  {
    id: "studio",
    name: "Studio / Efficiency",
    totes: 18,
    weeks: 1,
    dollies: 1,
    price: 129,
    popular: false,
    features: [
      "18 interlocking totes",
      "1 week rental",
      "1 dolly",
      "Labels + markers",
      "Delivery & pickup",
    ],
  },
  {
    id: "onebed",
    name: "1 Bedroom",
    totes: 32,
    weeks: 1,
    dollies: 2,
    price: 199,
    popular: true,
    features: [
      "32 interlocking totes",
      "1 week rental",
      "2 dollies",
      "Labels + markers",
      "Delivery & pickup",
      "Priority dispatch",
    ],
  },
  {
    id: "twobed",
    name: "2–3 Bedroom",
    totes: 48,
    weeks: 1,
    dollies: 2,
    price: 279,
    popular: false,
    features: [
      "48 interlocking totes",
      "1 week rental",
      "2 dollies",
      "Labels + markers",
      "Delivery & pickup",
      "Ozone option available",
    ],
  },
];

export const SERVICE_ZIPS = [
  "40202", "40203", "40204", "40205", "40206", "40207", "40208", "40209", "40210",
  "40211", "40212", "40213", "40214", "40215", "40216", "40217", "40218", "40219",
  "40220", "40222", "40223", "40225", "40228", "40229", "40241", "40242", "40243",
  "40245", "40258", "40272", "40291", "40299",
  "47129", "47130", "47150", "47119", "47124", "47172",
];

export const FAQ = [
  {
    q: "How clean are the totes?",
    a: "Every tote goes through our 6-step hospital-grade sanitization process including ozone treatment. Smoke-free bay options are available and sealed separately.",
  },
  {
    q: "What size are the totes?",
    a: 'Standard interlocking totes measure approximately 27" L × 17" W × 12" H with ~2.5 cu ft capacity. Designed so one person can comfortably handle a full load.',
  },
  {
    q: "Do you deliver and pick up?",
    a: "Yes. Delivery and pickup are included in every package within our Core Zone. Next-day dispatch is available for most Louisville ZIP codes.",
  },
  {
    q: "How long is the rental period?",
    a: "Standard packages include 1 week from delivery. Additional weeks are billed at the same per-tote rate. Just let us know before your scheduled pickup.",
  },
  {
    q: "What areas do you serve?",
    a: "Core service area covers Louisville Metro, Jefferson County, and key Southern Indiana communities (Jeffersonville, New Albany, Clarksville). Enter your ZIP in the Zone Checker to confirm.",
  },
  {
    q: "Can I extend or add more totes?",
    a: "Absolutely. Reply to your quote confirmation or call us. We can extend weeks or drop additional totes mid-rental.",
  },
];

export function calculateQuote(
  totes: number,
  weeks: number,
  ozone: boolean,
  smokeFree: boolean,
  dollies: number
) {
  const toteCost = totes * PRICING.basePerToteWeek * weeks;
  const ozoneCost = ozone ? totes * PRICING.ozonePremium * weeks : 0;
  const smokeCost = smokeFree ? PRICING.smokeFreeBay : 0;
  const dollyCost = dollies * PRICING.dolly;
  const delivery =
    totes >= PRICING.freeDeliveryMinTotes ? 0 : PRICING.deliveryFee;
  const subtotal = toteCost + ozoneCost + smokeCost + dollyCost + delivery;
  return {
    toteCost,
    ozoneCost,
    smokeCost,
    dollyCost,
    delivery,
    subtotal: Math.round(subtotal * 100) / 100,
  };
}

export type Package = (typeof PACKAGES)[0];
export type QuoteData = {
  totes: number;
  weeks: number;
  ozone: boolean;
  smokeFree: boolean;
  dollies: number;
  total: number;
};
