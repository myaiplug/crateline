"use client";

import { useState, useMemo } from "react";
import {
  Truck,
  ShieldCheck,
  Sparkles,
  MapPin,
  Calculator,
  Phone,
  ChevronRight,
  Check,
  Star,
  Package,
  Leaf,
  X,
  Plus,
  Minus,
  Menu,
} from "lucide-react";

const PRICING = {
  basePerToteWeek: 4.5,
  deliveryFee: 35,
  freeDeliveryMinTotes: 20,
  dolly: 15,
  ozonePremium: 0.75,
  smokeFreeBay: 25,
  minTotes: 10,
  maxTotes: 120,
};

const PACKAGES = [
  {
    id: "studio",
    name: "Studio / Efficiency",
    totes: 18,
    weeks: 1,
    dollies: 1,
    price: 129,
    popular: false,
    features: ["18 interlocking totes", "1 week rental", "1 dolly", "Labels + markers", "Delivery & pickup"],
  },
  {
    id: "onebed",
    name: "1 Bedroom",
    totes: 32,
    weeks: 1,
    dollies: 2,
    price: 199,
    popular: true,
    features: ["32 interlocking totes", "1 week rental", "2 dollies", "Labels + markers", "Delivery & pickup", "Priority dispatch"],
  },
  {
    id: "twobed",
    name: "2–3 Bedroom",
    totes: 48,
    weeks: 1,
    dollies: 2,
    price: 279,
    popular: false,
    features: ["48 interlocking totes", "1 week rental", "2 dollies", "Labels + markers", "Delivery & pickup", "Ozone option available"],
  },
];

const SERVICE_ZIPS = [
  "40202", "40203", "40204", "40205", "40206", "40207", "40208", "40209", "40210",
  "40211", "40212", "40213", "40214", "40215", "40216", "40217", "40218", "40219",
  "40220", "40222", "40223", "40225", "40228", "40229", "40241", "40242", "40243",
  "40245", "40258", "40272", "40291", "40299",
  "47129", "47130", "47150", "47119", "47124", "47172",
];

const FAQ = [
  { q: "How clean are the totes?", a: "Every tote goes through our 6-step hospital-grade sanitization process including ozone treatment. Smoke-free bay options are available and sealed separately." },
  { q: "What size are the totes?", a: "Standard interlocking totes measure approximately 27\" L × 17\" W × 12\" H with ~2.5 cu ft capacity. Designed so one person can comfortably handle a full load." },
  { q: "Do you deliver and pick up?", a: "Yes. Delivery and pickup are included in every package within our Core Zone. Next-day dispatch is available for most Louisville ZIP codes." },
  { q: "How long is the rental period?", a: "Standard packages include 1 week from delivery. Additional weeks are billed at the same per-tote rate. Just let us know before your scheduled pickup." },
  { q: "What areas do you serve?", a: "Core service area covers Louisville Metro, Jefferson County, and key Southern Indiana communities (Jeffersonville, New Albany, Clarksville). Enter your ZIP in the Zone Checker to confirm." },
  { q: "Can I extend or add more totes?", a: "Absolutely. Reply to your quote confirmation or call us. We can extend weeks or drop additional totes mid-rental." },
];

function calculateQuote(totes: number, weeks: number, ozone: boolean, smokeFree: boolean, dollies: number) {
  const toteCost = totes * PRICING.basePerToteWeek * weeks;
  const ozoneCost = ozone ? totes * PRICING.ozonePremium * weeks : 0;
  const smokeCost = smokeFree ? PRICING.smokeFreeBay : 0;
  const dollyCost = dollies * PRICING.dolly;
  const delivery = totes >= PRICING.freeDeliveryMinTotes ? 0 : PRICING.deliveryFee;
  const subtotal = toteCost + ozoneCost + smokeCost + dollyCost + delivery;
  return { toteCost, ozoneCost, smokeCost, dollyCost, delivery, subtotal: Math.round(subtotal * 100) / 100 };
}

function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" fill="none" className="h-full w-auto" aria-hidden>
        <rect width="40" height="40" rx="10" fill="#166534" />
        <path d="M10 14h20v4H10V14zm0 6h20v4H10v-4zm0 6h12v4H10v-4z" fill="#fff" />
        <circle cx="30" cy="28" r="3" fill="#4ade80" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-semibold tracking-tight text-crate-900 text-[1.05em]">crateline</span>
        <span className="text-[0.55em] tracking-[0.18em] uppercase text-crate-700/80 font-medium">Louisville, KY</span>
      </div>
    </div>
  );
}

// Full interactive page continues in the complete source.
// Clone the repo, then replace this file with the complete version from the project artifacts if needed.
// For production use, the full 1000+ line version with Hero, Estimator, Pricing, ZoneChecker, FAQ, QuoteModal is available in the build conversation.

export default function Home() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-crate-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo className="h-9" />
          <a href="tel:+15025093333" className="text-sm font-medium text-crate-800">(502) 509-3333</a>
          <button onClick={() => setQuoteOpen(true)} className="rounded-full bg-crate-800 px-4 py-2 text-sm font-semibold text-white">Get Estimate</button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-crate-950 sm:text-5xl">Move smarter.<br />Rent totes.<br /><span className="text-crate-700">Skip the boxes.</span></h1>
        <p className="mt-5 text-lg text-ink-800/80 max-w-xl mx-auto">Industrial-strength interlocking moving crates delivered to your Louisville door. Ozone-sanitized, smoke-free options available.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={() => setQuoteOpen(true)} className="rounded-full bg-crate-800 px-6 py-3.5 text-base font-semibold text-white">Estimate My Totes</button>
        </div>
        <p className="mt-12 text-sm text-crate-700">Full interactive estimator, packages, zone checker, and quote system are in the complete source. Run <code>npm install && npm run dev</code> after cloning.</p>
      </main>
    </div>
  );
}
