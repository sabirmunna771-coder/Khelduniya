import { brand } from "@/lib/brand";

/** Clean SVG recreation of the selected logo: tile globe + play triangle + gold orbit. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`${brand.name} logo`} style={{ filter: "drop-shadow(0 4px 0 rgba(10,28,66,0.95)) drop-shadow(0 7px 0 rgba(3,10,28,0.9)) drop-shadow(0 14px 22px rgba(109,40,217,0.6))" }}>
      <defs>
        <linearGradient id="kd-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="96" height="96" rx="26" fill="url(#kd-mark)" />
      <g>
        <circle cx="50" cy="50" r="27" fill="#0B2149" opacity="0.35" />
        {[
          [34, 30, "#FF5A4E"], [50, 26, "#FFB81C"], [66, 30, "#22C3EE"],
          [28, 46, "#7ED321"], [72, 46, "#EC4899"],
          [34, 66, "#F97316"], [50, 72, "#A855F7"], [66, 66, "#14B8A6"]
        ].map(([x, y, fill], i) => (
          <rect key={i} x={Number(x) - 6} y={Number(y) - 6} width="12" height="12" rx="3.5" fill={String(fill)} />
        ))}
        <path d="M43 38 L66 50 L43 62 Z" fill="#FFFFFF" />
        <ellipse cx="50" cy="50" rx="40" ry="14" fill="none" stroke="#FFB81C" strokeWidth="3" transform="rotate(-18 50 50)" />
        <circle cx="86" cy="36" r="4" fill="#FFB81C" />
      </g>
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={compact ? 34 : 42} />
      <span className="leading-none">
        <span className="heading-3d-sm font-heading text-xl font-black tracking-tight text-white sm:text-2xl">
          {brand.nameParts[0]}
          <span className="text-gradient">{brand.nameParts[1]}</span>
        </span>
        {!compact && (
          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            {brand.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
