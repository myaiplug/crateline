"use client";

import { useState, useEffect } from "react";
import { X, Check } from "lucide-react";
import type { QuoteData } from "@/lib/data";

export function QuoteModal({
  open,
  onClose,
  initial,
}: {
  open: boolean;
  onClose: () => void;
  initial?: QuoteData | null;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) setSubmitted(false);
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const quote = {
      id: Date.now(),
      name,
      phone,
      email,
      address,
      notes,
      ...initial,
      createdAt: new Date().toISOString(),
    };
    try {
      const existing = JSON.parse(localStorage.getItem("crateline_quotes") || "[]");
      existing.unshift(quote);
      localStorage.setItem("crateline_quotes", JSON.stringify(existing.slice(0, 20)));
    } catch {}
    setTimeout(() => {
      setSaving(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 p-4 sm:items-center">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-crate-100 bg-white px-6 py-4">
          <h3 className="text-lg font-bold text-crate-950">
            {submitted ? "Quote locked" : "Build your live quote"}
          </h3>
          <button onClick={onClose} className="rounded-full p-1.5 hover:bg-crate-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="px-6 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
              <Check className="h-7 w-7 text-emerald-700" />
            </div>
            <h4 className="mt-4 text-xl font-bold text-crate-950">You’re on the list</h4>
            <p className="mt-2 text-sm text-ink-800/70">
              We’ll confirm availability and dispatch window by SMS/email within the hour during business hours.
            </p>
            {initial && (
              <p className="mt-4 rounded-xl bg-crate-50 px-4 py-3 text-sm font-medium text-crate-900">
                Estimate: <strong>${initial.total.toFixed(0)}</strong> · {initial.totes} totes · {initial.weeks} wk
              </p>
            )}
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-crate-800 px-6 py-2.5 text-sm font-bold text-white"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 px-6 py-6">
            {initial && (
              <div className="rounded-xl bg-crate-50 px-4 py-3 text-sm text-crate-900">
                <strong>${initial.total.toFixed(0)}</strong> · {initial.totes} totes · {initial.weeks} week
                {initial.weeks > 1 ? "s" : ""}
                {initial.ozone && " · Ozone"}
                {initial.smokeFree && " · Smoke-Free"}
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-crate-800">
                Full name
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-crate-200 px-4 py-2.5 outline-none focus:border-crate-500 focus:ring-2 focus:ring-crate-100"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-crate-800">
                  Phone
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-crate-200 px-4 py-2.5 outline-none focus:border-crate-500 focus:ring-2 focus:ring-crate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-crate-800">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-crate-200 px-4 py-2.5 outline-none focus:border-crate-500 focus:ring-2 focus:ring-crate-100"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-crate-800">
                Delivery address / ZIP
              </label>
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-crate-200 px-4 py-2.5 outline-none focus:border-crate-500 focus:ring-2 focus:ring-crate-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-crate-800">
                Notes / preferred dates
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-crate-200 px-4 py-2.5 outline-none focus:border-crate-500 focus:ring-2 focus:ring-crate-100"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-full bg-crate-800 py-3.5 text-sm font-bold text-white transition hover:bg-crate-900 disabled:opacity-60"
            >
              {saving ? "Locking quote…" : "Submit & lock quote"}
            </button>
            <p className="text-center text-[11px] text-ink-800/50">
              We’ll text/email confirmation. No payment collected until dispatch.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
