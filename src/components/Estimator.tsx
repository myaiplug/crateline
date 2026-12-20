"use client";

import { useState, useMemo } from "react";
import { Plus, Minus } from "lucide-react";
import { PRICING, calculateQuote, type QuoteData } from "@/lib/data";

export function Estimator({
  onOpenQuote,
}: {
  onOpenQuote: (data: QuoteData) => void;
}) {
  const [totes, setTotes] = useState(32);
  const [weeks, setWeeks] = useState(1);
  const [ozone, setOzone] = useState(true);
  const [smokeFree, setSmokeFree] = useState(false);
  const [dollies, setDollies] = useState(2);

  const quote = useMemo(
    () => calculateQuote(totes, weeks, ozone, smokeFree, dollies),
    [totes, weeks, ozone, smokeFree, dollies]
  );

  return (
    <section id="estimator" className="border-t border-crate-100 bg-crate-50/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-crate-950 sm:text-4xl">
            Live tote estimator
          </h2>
          <p className="mt-3 text-lg text-ink-800/70">
            Adjust quantities and options. Instant transparent pricing.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 rounded-3xl border border-crate-100 bg-white p-6 shadow-lg shadow-crate-900/5 sm:p-8 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-3">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-crate-950">Number of totes</label>
                <span className="rounded-full bg-crate-100 px-3 py-0.5 text-sm font-bold text-crate-800">
                  {totes}
                </span>
              </div>
              <input
                type="range"
                min={PRICING.minTotes}
                max={PRICING.maxTotes}
                value={totes}
                onChange={(e) => setTotes(Number(e.target.value))}
                className="w-full accent-crate-700"
              />
              <div className="mt-1 flex justify-between text-xs text-ink-800/50">
                <span>{PRICING.minTotes}</span>
                <span>{PRICING.maxTotes}</span>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-crate-950">Rental weeks</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setWeeks(Math.max(1, weeks - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-crate-200 text-crate-800 hover:bg-crate-50"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-crate-900">{weeks}</span>
                  <button
                    onClick={() => setWeeks(Math.min(8, weeks + 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-crate-200 text-crate-800 hover:bg-crate-50"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-crate-100 p-3 transition hover:bg-crate-50">
                <input
                  type="checkbox"
                  checked={ozone}
                  onChange={(e) => setOzone(e.target.checked)}
                  className="h-4 w-4 accent-crate-700"
                />
                <div>
                  <div className="text-sm font-semibold text-crate-950">Ozone sanitization</div>
                  <div className="text-xs text-ink-800/60">+$0.75 / tote / week · zero odor & allergen sealed</div>
                </div>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-crate-100 p-3 transition hover:bg-crate-50">
                <input
                  type="checkbox"
                  checked={smokeFree}
                  onChange={(e) => setSmokeFree(e.target.checked)}
                  className="h-4 w-4 accent-crate-700"
                />
                <div>
                  <div className="text-sm font-semibold text-crate-950">Smoke-Free Bay</div>
                  <div className="text-xs text-ink-800/60">+$25 flat · dedicated clean bay inventory</div>
                </div>
              </label>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-crate-950">Dollies</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setDollies(Math.max(0, dollies - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-crate-200 text-crate-800 hover:bg-crate-50"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-crate-900">{dollies}</span>
                  <button
                    onClick={() => setDollies(Math.min(4, dollies + 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-crate-200 text-crate-800 hover:bg-crate-50"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-ink-800/50">$15 each · recommended 1 per 15–20 totes</p>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl bg-crate-900 p-5 text-white lg:col-span-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-crate-300">
              Your estimate
            </div>
            <div className="mt-3 text-4xl font-bold tracking-tight">
              ${quote.subtotal.toFixed(0)}
            </div>
            <div className="mt-1 text-sm text-crate-300">
              {totes} totes · {weeks} week{weeks > 1 ? "s" : ""}
            </div>
            <ul className="mt-5 space-y-2 text-sm text-crate-100">
              <li className="flex justify-between">
                <span>Totes</span>
                <span>${quote.toteCost.toFixed(0)}</span>
              </li>
              {quote.ozoneCost > 0 && (
                <li className="flex justify-between">
                  <span>Ozone</span>
                  <span>${quote.ozoneCost.toFixed(0)}</span>
                </li>
              )}
              {quote.smokeCost > 0 && (
                <li className="flex justify-between">
                  <span>Smoke-Free Bay</span>
                  <span>${quote.smokeCost.toFixed(0)}</span>
                </li>
              )}
              {quote.dollyCost > 0 && (
                <li className="flex justify-between">
                  <span>Dollies</span>
                  <span>${quote.dollyCost.toFixed(0)}</span>
                </li>
              )}
              <li className="flex justify-between">
                <span>Delivery</span>
                <span>{quote.delivery === 0 ? "Free" : `$${quote.delivery}`}</span>
              </li>
            </ul>
            <button
              onClick={() =>
                onOpenQuote({
                  totes,
                  weeks,
                  ozone,
                  smokeFree,
                  dollies,
                  total: quote.subtotal,
                })
              }
              className="mt-6 w-full rounded-full bg-white py-3 text-sm font-bold text-crate-900 transition hover:bg-crate-50"
            >
              Lock this quote →
            </button>
            <p className="mt-3 text-center text-[11px] text-crate-400">
              Final total confirmed on dispatch. No surprise fees.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
