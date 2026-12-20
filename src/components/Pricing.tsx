"use client";

import { Check } from "lucide-react";
import { PACKAGES, type Package } from "@/lib/data";

export function Pricing({ onSelect }: { onSelect: (pkg: Package) => void }) {
  return (
    <section id="pricing" className="border-t border-crate-100 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-crate-950 sm:text-4xl">
            Ready packages
          </h2>
          <p className="mt-3 text-lg text-ink-800/70">
            All packages include delivery, pickup, labels, and markers.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col rounded-3xl border p-6 transition ${
                pkg.popular
                  ? "border-crate-600 bg-crate-50 shadow-lg shadow-crate-900/10"
                  : "border-crate-100 bg-white hover:border-crate-200"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-crate-800 px-3 py-1 text-xs font-bold text-white">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold text-crate-950">{pkg.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-crate-900">
                  ${pkg.price}
                </span>
                <span className="text-sm text-ink-800/60">/ week</span>
              </div>
              <p className="mt-1 text-sm text-ink-800/70">
                {pkg.totes} totes · {pkg.dollies} dolly{pkg.dollies > 1 ? "s" : ""}
              </p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-800/80">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-crate-600" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onSelect(pkg)}
                className={`mt-6 w-full rounded-full py-3 text-sm font-bold transition ${
                  pkg.popular
                    ? "bg-crate-800 text-white hover:bg-crate-900"
                    : "border-2 border-crate-200 text-crate-900 hover:border-crate-400 hover:bg-crate-50"
                }`}
              >
                Select package
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
