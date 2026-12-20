export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="h-full w-auto"
        aria-hidden
      >
        <rect width="40" height="40" rx="10" fill="#166534" />
        <path
          d="M10 14h20v4H10V14zm0 6h20v4H10v-4zm0 6h12v4H10v-4z"
          fill="#fff"
        />
        <circle cx="30" cy="28" r="3" fill="#4ade80" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-semibold tracking-tight text-crate-900 text-[1.05em]">
          crateline
        </span>
        <span className="text-[0.55em] tracking-[0.18em] uppercase text-crate-700/80 font-medium">
          Louisville, KY
        </span>
      </div>
    </div>
  );
}
