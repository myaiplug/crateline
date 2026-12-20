import { Calculator, Truck, Package, Leaf } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Calculator,
      title: "Estimate or Package",
      desc: "Use the live estimator or pick a ready package. Know your total before you commit.",
    },
    {
      icon: Truck,
      title: "We Deliver Clean",
      desc: "Hospital-grade sanitized totes arrive stacked at your door. Smoke-free ozone bay available.",
    },
    {
      icon: Package,
      title: "Pack & Move",
      desc: "Interlocking design stacks securely. One person can handle a full tote comfortably.",
    },
    {
      icon: Leaf,
      title: "We Pick Up",
      desc: "When you’re unpacked, schedule pickup. No cardboard waste, no residual mess.",
    },
  ];

  return (
    <section id="how" className="border-t border-crate-100 bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-crate-950 sm:text-4xl">
            How it works
          </h2>
          <p className="mt-3 text-lg text-ink-800/70">
            Four clean steps. Zero cardboard chaos.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-crate-100 text-crate-800">
                <s.icon className="h-6 w-6" />
              </div>
              <div className="mb-1 text-xs font-bold uppercase tracking-wider text-crate-600">
                Step {i + 1}
              </div>
              <h3 className={"text-lg font-semibold text-crate-950"}>{s.title}</h3>
              <p className={"mt-1.5 text-sm leading-relaxed text-ink-800/70"}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
