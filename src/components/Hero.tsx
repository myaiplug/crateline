"use client";

import { ShieldCheck, Sparkles, Calculator, Star, Truck } from "lucide-react";

export function Hero({
  onEstimate,
  onQuote,
}: {
  onEstimate: () => void;
  onQuote: () => void;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-crate-50/80 to-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-crate-100 px-3 py-1 text-xs font-semibold text-crate-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              6-Step Hospital-Grade Sanitization
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5" />
              Smoke-Free Bay Available
            </span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-crate-950 sm:text-5xl lg:text-[3.25rem] leading-[1.1]">
            Move smarter.
            <br />
            Rent totes.
            <br />
            <span className="text-crate-700">Skip the boxes.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-ink-800/80 leading-relaxed">
            Industrial-strength, interlocking moving crates delivered to your
            Louisville door and picked up when you unpack. Choose{" "}
            <strong className="text-crate-800">Smoke-Free</strong> ozone-sanitized
            bays or standard crates with live quote tracking and instant
            dispatch alerts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={onEstimate}
              className="inline-flex items-center gap-2 rounded-full bg-crate-800 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-crate-900/20 transition hover:bg-crate-900"
            >
              <Calculator className="h-5 w-5" />
              Estimate My Totes
            </button>
            <button
              onClick={onQuote}
              className="inline-flex items-center gap-2 rounded-full border-2 border-crate-200 bg-white px-6 py-3.5 text-base font-semibold text-crate-900 transition hover:border-crate-400 hover:bg-crate-50"
            >
              Build Live Quote
            </button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-ink-900">4.9</span>
              <span className="text-ink-800/70">Louisville movers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-crate-700" />
              <span className="font-medium text-ink-800">6-Step hospital-grade wash</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-crate-700" />
              <span className="font-medium text-ink-800">Free Core Zone delivery</span>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-md rounded-3xl border border-crate-100 bg-white p-6 shadow-xl shadow-crate-900/5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-crate-700/70">
                Louisville Dispatch Stack
              </span>
              <span className="rounded-full bg-crate-800 px-2.5 py-1 text-[11px] font-semibold text-white">
                Bay: Smoke-Free Ozone
              </span>
            </div>
            <div className="relative mx-auto flex h-56 w-48 flex-col items-center justify-end">
              <div
                className="absolute bottom-12 w-36 rounded-lg border-2 border-crate-700 bg-crate-600 shadow-lg"
                style={{ height: 48 }}
              >
                <div className="flex h-full items-center justify-center text-[10px] font-bold tracking-widest text-white/90">
                  CRATELINE
                </div>
              </div>
              <div
                className="absolute bottom-[4.75rem] w-40 rounded-lg border-2 border-crate-700 bg-crate-500 shadow-lg"
                style={{ height: 52 }}
              >
                <div className="absolute -top-2.5 left-3 rounded bg-crate-900 px-2 py-0.5 text-[9px] font-semibold text-white">
                  Ozone Sanitized Bay
                </div>
              </div>
              <div
                className="absolute bottom-[7.75rem] w-36 rounded-lg border-2 border-crate-700 bg-crate-400 shadow-lg"
                style={{ height: 48 }}
              />
              <div className="absolute bottom-0 flex w-full justify-center gap-8">
                <div className="h-3 w-3 rounded-full bg-crate-800" />
                <div className="h-3 w-3 rounded-full bg-crate-800" />
              </div>
              <div className="absolute -bottom-1 left-6 h-5 w-5 rounded-full border-2 border-crate-900 bg-crate-200" />
              <div className="absolute -bottom-1 right-6 h-5 w-5 rounded-full border-2 border-crate-900 bg-crate-200" />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-crate-50 px-3 py-2.5">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-4 w-4 text-crate-700" />
                <span className="font-medium text-crate-900">Next-day dispatch open</span>
              </div>
              <span className="flex items-center gap-1 text-xs text-crate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Cloud & SMS ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
