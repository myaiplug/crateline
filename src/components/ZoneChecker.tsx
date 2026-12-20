"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { SERVICE_ZIPS } from "@/lib/data";

export function ZoneChecker() {
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<"core" | "edge" | "out" | null>(null);

  const check = () => {
    const clean = zip.trim();
    if (SERVICE_ZIPS.includes(clean)) {
      setResult("core");
    } else if (clean.length === 5 && /^\d+$/.test(clean)) {
      setResult("edge");
    } else {
      setResult("out");
    }
  };

  return (
    <section id="zones" className="border-t border-crate-100 bg-crate-50/40 py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <MapPin className="mx-auto h-10 w-10 text-crate-700" />
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-crate-950">
          Zone checker
        </h2>
        <p className="mt-3 text-lg text-ink-800/70">
          Enter your ZIP to confirm free Core Zone delivery & next-day options.
        </p>
        <div className="mx-auto mt-8 flex max-w-sm gap-2">
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            placeholder="e.g. 40205"
            value={zip}
            onChange={(e) => {
              setZip(e.target.value.replace(/\D/g, "").slice(0, 5));
              setResult(null);
            }}
            className="flex-1 rounded-full border border-crate-200 px-5 py-3 text-center text-lg font-medium outline-none focus:border-crate-500 focus:ring-2 focus:ring-crate-200"
          />
          <button
            onClick={check}
            className="rounded-full bg-crate-800 px-6 py-3 text-sm font-bold text-white hover:bg-crate-900"
          >
            Check
          </button>
        </div>
        {result === "core" && (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-emerald-900">
            <strong>Core Zone</strong> — Free delivery & pickup. Next-day dispatch available.
          </div>
        )}
        {result === "edge" && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-amber-900">
            <strong>Extended Zone</strong> — Delivery available with a modest fee. Call or request a custom quote.
          </div>
        )}
        {result === "out" && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-red-900">
            Outside current service area. We’re expanding — leave your number on a quote request.
          </div>
        )}
      </div>
    </section>
  );
}
