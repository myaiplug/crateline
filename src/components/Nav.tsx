"use client";

import { useState } from "react";
import { Phone, X, Menu } from "lucide-react";
import { Logo } from "./Logo";

export function Nav({ onQuote }: { onQuote: () => void }) {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#how", label: "How It Works" },
    { href: "#estimator", label: "Estimator" },
    { href: "#pricing", label: "Pricing" },
    { href: "#zones", label: "Zone Checker" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-crate-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex-shrink-0">
          <Logo className="h-9" />
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-800/80 transition hover:text-crate-800"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="tel:+15025093333"
            className="hidden items-center gap-1.5 text-sm font-medium text-crate-800 sm:flex"
          >
            <Phone className="h-4 w-4" />
            (502) 509-3333
          </a>
          <button
            onClick={onQuote}
            className="rounded-full bg-crate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-crate-900"
          >
            Get Estimate
          </button>
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-crate-100 bg-white px-4 py-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm font-medium text-ink-800"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
