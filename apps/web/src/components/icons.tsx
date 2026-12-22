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
export function CalendarIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" />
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

export function UserIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" /><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}
export function EyeIcon({ className = "h-5 w-5", off = false }: IconProps & { off?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="m4 4 16 16" />}
    </svg>
  );
}
export function LockIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
      <rect x="4.5" y="10.5" width="15" height="9.5" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15.2" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function MailIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m4 7 8 6 8-6" />
    </svg>
  );
}
export function UploadIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" /><path d="M4 16.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-2.5" />
    </svg>
  );
}
export function CodeIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  );
}
export function ShieldIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 5 5.5v5.2c0 4.6 3 8 7 9.8 4-1.8 7-5.2 7-9.8V5.5L12 3Z" /><path d="m9 11.8 2.2 2.2L15.5 9.7" />
    </svg>
  );
}
export function AlertIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4 2.8 20h18.4L12 4Z" /><path d="M12 10v4.5" /><circle cx="12" cy="17.4" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function XIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="m5 5 14 14M19 5 5 19" />
    </svg>
  );
}
export function TrashIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6.5h16M9.5 6V4.5A1.5 1.5 0 0 1 11 3h2a1.5 1.5 0 0 1 1.5 1.5V6M6 6.5l1 13a1.5 1.5 0 0 0 1.5 1.4h7A1.5 1.5 0 0 0 17 19.5l1-13" /><path d="M10 11v6M14 11v6" />
    </svg>
  );
}
export function PencilIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15.5 4.5a2.4 2.4 0 0 1 3.4 0l.6.6a2.4 2.4 0 0 1 0 3.4L8 20H4v-4L15.5 4.5Z" /><path d="m13.8 6.2 4 4" />
    </svg>
  );
}
export function ChevronDownIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 9 7 7 7-7" />
    </svg>
  );
}
export function ArchiveIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="4" width="17" height="4.5" rx="1.5" /><path d="M5.5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h10A1.5 1.5 0 0 0 18.5 19V8.5" /><path d="M10 12.5h4" />
    </svg>
  );
}
export function ImageIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" /><circle cx="9" cy="10" r="1.8" /><path d="m5 17.5 4.5-4 3.5 3 2.5-2.3L19 17.5" />
    </svg>
  );
}
export function SendIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 3.5 10.5 14M21 3.5 14.5 21l-4-7-7-4L21 3.5Z" />
    </svg>
  );
}
export function LogoutIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4h-6.5A1.5 1.5 0 0 0 6 5.5v13A1.5 1.5 0 0 0 7.5 20H14" /><path d="m11 8.5 3.5 3.5L11 15.5M14.5 12H21" />
    </svg>
  );
}
export function SettingsIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" />
    </svg>
  );
}
export function ChartIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
      <path d="M4 20.5h16.5" /><path d="M7 20v-6M12 20V9M17 20v-9.5" />
    </svg>
  );
}
export function LayersIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
      <path d="m12 3.5 9 4.8-9 4.8-9-4.8 9-4.8Z" /><path d="m3.8 12.8 8.2 4.4 8.2-4.4M3.8 17l8.2 4.4L20.2 17" />
    </svg>
  );
}

export function MenuIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
      <path d="M4 6.5h16M4 12h16M4 17.5h16" />
    </svg>
  );
}
export function BrainIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 4.5A2.8 2.8 0 0 0 6.7 7.3c-1.6.4-2.7 1.8-2.7 3.5 0 .7.2 1.4.6 2A3.4 3.4 0 0 0 7.5 19c.6.5 1.4.8 2 .8V6.2c0-1-.8-1.7-0-1.7Z" />
      <path d="M14.5 4.5a2.8 2.8 0 0 1 2.8 2.8c1.6.4 2.7 1.8 2.7 3.5 0 .7-.2 1.4-.6 2a3.4 3.4 0 0 1-2.9 6.2c-.6.5-1.4.8-2 .8V6.2c0-1 .8-1.7 0-1.7Z" />
    </svg>
  );
}
export function UsersIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
      <circle cx="9" cy="8.5" r="3.5" /><path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M15.5 5.6a3.5 3.5 0 0 1 0 5.8M17.5 14.6A6 6 0 0 1 21 20" />
    </svg>
  );
}
export function SmileIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" /><path d="M8 14.5a5 5 0 0 0 8 0" />
      <circle cx="9" cy="9.5" r="0.8" fill="currentColor" stroke="none" /><circle cx="15" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function LeafIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19C5 11 10 5 20 4c-.6 10-5.5 15-13 15" /><path d="M5 19c1.5-5 4.5-8.5 9-11" />
    </svg>
  );
}
export function CrownIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
      <path d="m3.5 8 4.5 3.5L12 5l4 6.5L20.5 8 19 18.5H5L3.5 8Z" /><path d="M5 21h14" strokeLinecap="round" />
    </svg>
  );
}
export function TargetIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
      <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function CompassIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  );
}
export function CursorIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
      <path d="M6 3.5 18 12l-6.5 1.5L9 20 6 3.5Z" />
    </svg>
  );
}
export function BallIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><path d="M12 8l3 2.2-1.2 3.6h-3.6L9 10.2 12 8Z" /><path d="M12 3v5M20.5 9.5 15 10.2M17.5 19l-3.7-5.2M6.5 19l3.7-5.2M3.5 9.5 9 10.2" />
    </svg>
  );
}
export function WordIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4 19 5-14 5 14M6 14h6" /><path d="M16.5 19v-6a2.5 2.5 0 0 1 5 0v6M16.5 15.5h5" />
    </svg>
  );
}
