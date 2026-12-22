import { brand } from "@/lib/brand";

/** Flat logo mark: solid violet tile + coloured tiles + play triangle. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`${brand.name} logo`}>
      <rect x="2" y="2" width="96" height="96" rx="18" fill="#6d28d9" />
      <g>
        {[
          [34, 30, "#ff5a4e"], [50, 26, "#ffb81c"], [66, 30, "#22c3ee"],
          [28, 46, "#7ed321"], [72, 46, "#ec4899"],
          [34, 66, "#f97316"], [50, 72, "#a855f7"], [66, 66, "#14b8a6"]
        ].map(([x, y, fill], i) => (
          <rect key={i} x={Number(x) - 6} y={Number(y) - 6} width="12" height="12" rx="3" fill={String(fill)} />
        ))}
        <path d="M43 38 L66 50 L43 62 Z" fill="#ffffff" />
      </g>
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={compact ? 34 : 42} />
      <span className="leading-none">
        <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
          {brand.nameParts[0]}
          <span className="text-violet-400">{brand.nameParts[1]}</span>
        </span>
        {!compact && (
          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
            {brand.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
