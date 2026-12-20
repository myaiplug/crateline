"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { FAQ } from "@/lib/data";

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-crate-100 bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-crate-950 sm:text-4xl">
          Frequently asked
        </h2>
        <div className="mt-10 space-y-3">
          {FAQ.map((item, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-crate-100"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-base font-semibold text-crate-950 hover:bg-crate-50"
              >
                {item.q}
                <ChevronRight
                  className={`h-5 w-5 flex-shrink-0 text-crate-600 transition ${
                    open === i ? "rotate-90" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="border-t border-crate-50 px-5 pb-4 pt-2 text-sm leading-relaxed text-ink-800/80">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
