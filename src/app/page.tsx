"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Estimator } from "@/components/Estimator";
import { Pricing } from "@/components/Pricing";
import { ZoneChecker } from "@/components/ZoneChecker";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { QuoteModal } from "@/components/QuoteModal";
import type { Package, QuoteData } from "@/lib/data";

export default function Home() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteData, setQuoteData] = useState<QuoteData | null>(null);

  const openQuote = (data?: QuoteData) => {
    setQuoteData(data || null);
    setQuoteOpen(true);
  };

  const selectPackage = (pkg: Package) => {
    openQuote({
      totes: pkg.totes,
      weeks: pkg.weeks,
      ozone: true,
      smokeFree: false,
      dollies: pkg.dollies,
      total: pkg.price,
    });
  };

  return (
    <div className="min-h-screen">
      <Nav onQuote={() => openQuote()} />
      <main>
        <Hero
          onEstimate={() => {
            document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" });
          }}
          onQuote={() => openQuote()}
        />
        <HowItWorks />
        <Estimator onOpenQuote={openQuote} />
        <Pricing onSelect={selectPackage} />
        <ZoneChecker />
        <FAQSection />
        <section className="border-t border-crate-100 bg-crate-900 py-16 text-center text-white">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="text-3xl font-bold tracking-tight">
              Ready to move without the cardboard?
            </h2>
            <p className="mt-3 text-crate-200">
              Get a live estimate in under a minute. Next-day dispatch for Core Zone Louisville.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => openQuote()}
                className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-crate-900 hover:bg-crate-50"
              >
                Build Live Quote
              </button>
              <a
                href="tel:+15025093333"
                className="inline-flex items-center gap-2 rounded-full border border-crate-600 px-7 py-3.5 text-sm font-bold text-white hover:bg-crate-800"
              >
                <Phone className="h-4 w-4" />
                (502) 509-3333
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        initial={quoteData}
      />
    </div>
  );
}
