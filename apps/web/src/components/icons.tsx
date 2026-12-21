type IconProps = { className?: string };

export function SearchIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" />
    </svg>
  );
}
export function PlayIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5-13-7.5Z" /></svg>
  );
}
export function StarIcon({ className = "h-4 w-4", filled = true }: IconProps & { filled?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.4l6.1-.8L12 3Z" />
    </svg>
  );
}
export function HeartIcon({ className = "h-5 w-5", filled = false }: IconProps & { filled?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 20.5S3.5 15.4 3.5 9.6C3.5 6.5 5.8 4.5 8.4 4.5c1.5 0 2.9.8 3.6 2 .7-1.2 2.1-2 3.6-2 2.6 0 4.9 2 4.9 5.1 0 5.8-8.5 10.9-8.5 10.9Z" />
    </svg>
  );
}
export function FlameIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5c.8 3.2-.6 5-2 6.6C8.6 10.7 7.5 12 7.5 14a4.5 4.5 0 0 0 9 0c0-1.5-.7-2.7-1.5-3.9-.4 1-1 1.7-2 2.2.6-3.3-.1-6.9-1-9.8ZM12 21.5A6.9 6.9 0 0 1 5 14.6c0-2.9 1.6-5 3-6.8C9.6 5.7 11 3.9 10.8 1.5c3.4 1.6 5.7 5 6.5 8 .5-.6.9-1.3 1.2-2.1 1.1 1.8 1.5 3.9 1.5 5.9A8 8 0 0 1 12 21.5Z" />
    </svg>
  );
}
export function SparkleIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Zm7 11 .9 3.1L23 17l-3.1.9L19 21l-.9-3.1L15 17l3.1-.9L19 13ZM5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7L5 15Z" />
    </svg>
  );
}
export function ExpandIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
    </svg>
  );
}
export function VolumeIcon({ className = "h-5 w-5", muted = false }: IconProps & { muted?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" stroke="none" />
      {muted ? <path d="m16 9 6 6M22 9l-6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.5 9.5 0 0 1 0 13" />}
    </svg>
  );
}
export function ShareIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="12" r="3" /><circle cx="18" cy="5" r="3" /><circle cx="18" cy="19" r="3" />
      <path d="m8.6 10.6 6.8-4.2M8.6 13.4l6.8 4.2" />
    </svg>
  );
}
export function FlagIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 21V4" /><path d="M5 4h12l-2.5 4L17 12H5" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function ClockIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" />
    </svg>
  );
}
export function GridIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" />
    </svg>
  );
}

export function ChevronIcon({ className = "h-5 w-5", dir = "right" }: IconProps & { dir?: "left" | "right" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}>
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}
export function HomeIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3.5 10.5 8.5-7 8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M9.5 20v-5.5h5V20" />
    </svg>
  );
}
export function GamepadIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.5 8h9a5 5 0 0 1 4.9 6l-.7 2.8a3 3 0 0 1-5.3 1.5L14 16.5h-4l-1.4 1.8a3 3 0 0 1-5.3-1.5L2.6 14A5 5 0 0 1 7.5 8Z" />
      <path d="M7.5 11v4M5.5 13h4" /><circle cx="16" cy="11.5" r="0.6" fill="currentColor" /><circle cx="18.2" cy="14" r="0.6" fill="currentColor" />
    </svg>
  );
}
export function TrophyIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 5H4a3 3 0 0 0 3.2 4M17 5h3a3 3 0 0 1-3.2 4" />
      <path d="M12 14v3M8.5 20.5h7M10 17h4l.7 3.5H9.3L10 17Z" />
    </svg>
  );
}
export function CheckIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}
export function PuzzleIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
      <path d="M10 4a2.2 2.2 0 1 1 4 0h6v6h-2.2a2.2 2.2 0 1 0 0 4H20v6h-6v-2.2a2.2 2.2 0 1 0-4 0V20H4v-6h2.2a2.2 2.2 0 1 0 0-4H4V4h6Z" />
    </svg>
  );
}
export function CarIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 16.5 5.6 10A2 2 0 0 1 7.5 8.5h9A2 2 0 0 1 18.4 10L20 16.5" />
      <path d="M3 16.5h18V20h-2.5M3 20h2.5" /><circle cx="7.5" cy="17.8" r="1.6" /><circle cx="16.5" cy="17.8" r="1.6" />
      <path d="M8.5 12.5h7" />
    </svg>
  );
}
export function DiceIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="8.2" cy="8.2" r="1.5" fill="currentColor" stroke="none" /><circle cx="15.8" cy="8.2" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="8.2" cy="15.8" r="1.5" fill="currentColor" stroke="none" /><circle cx="15.8" cy="15.8" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function BoltIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 2 4.5 13.5H11L9.5 22 19 9.5h-6.5L13 2Z" />
    </svg>
  );
}
