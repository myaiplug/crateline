import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-crate-100 bg-crate-950 text-crate-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo className="h-9 invert brightness-0 invert" />
            <p className="mt-3 max-w-xs text-sm text-crate-300">
              Industrial-strength interlocking moving crates for Louisville & Southern Indiana.
              Hospital-grade clean. Delivered. Picked up.
            </p>
          </div>
          <div className="flex flex-wrap gap-10 text-sm">
            <div>
              <div className="font-semibold text-white">Service</div>
              <ul className="mt-2 space-y-1.5 text-crate-300">
                <li><a href="#how" className="hover:text-white">How it works</a></li>
                <li><a href="#estimator" className="hover:text-white">Estimator</a></li>
                <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                <li><a href="#zones" className="hover:text-white">Zone checker</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-white">Contact</div>
              <ul className="mt-2 space-y-1.5 text-crate-300">
                <li>
                  <a href="tel:+15025093333" className="hover:text-white">
                    (502) 509-3333
                  </a>
                </li>
                <li>Louisville, KY</li>
                <li>Next-day dispatch available</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-crate-800 pt-6 text-center text-xs text-crate-500">
          © {new Date().getFullYear()} Crateline · Built for Louisville movers · All rights reserved
        </div>
      </div>
    </footer>
  );
}
