"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ComponentType } from "react";
import { brand } from "@/lib/brand";
import { useAuthUser } from "./auth/useAuthUser";
import { LogoMark } from "./Logo";
import {
  BallIcon, BoltIcon, CarIcon, ClockIcon, CodeIcon, CompassIcon, CursorIcon, DiceIcon,
  FlameIcon, GamepadIcon, GridIcon, HeartIcon, HomeIcon, PuzzleIcon, SmileIcon,
  SparkleIcon, TargetIcon, TrophyIcon, UserIcon, WordIcon, XIcon
} from "./icons";

type Item = {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

const mainItems: Item[] = [
  { href: "/", label: "Home", icon: HomeIcon },
  { href: "/recent", label: "Recently Played", icon: ClockIcon },
  { href: "/favorites", label: "Favorites", icon: HeartIcon },
  { href: "/new", label: "New", icon: SparkleIcon },
  { href: "/trending", label: "Trending", icon: FlameIcon },
  { href: "/popular", label: "Popular", icon: TrophyIcon },
  { href: "/playable", label: "Playable Now", icon: BoltIcon }
];

/* Extra genre rows map to the closest real page/tag - no dead links. */
const categoryItems: Item[] = [
  { href: "/games/puzzle", label: "Puzzle", icon: PuzzleIcon },
  { href: "/games/arcade", label: "Arcade", icon: GamepadIcon },
  { href: "/games/racing", label: "Racing", icon: CarIcon },
  { href: "/games/board", label: "Board & Cards", icon: DiceIcon },
  { href: "/games/casual", label: "Casual", icon: SmileIcon },
  { href: "/games/arcade", label: "Action", icon: BoltIcon },
  { href: "/games/arcade", label: ".io", icon: GridIcon },
  { href: "/tag/brain", label: "Word", icon: WordIcon },
  { href: "/games/racing", label: "Sports", icon: BallIcon },
  { href: "/games/arcade", label: "Shooting", icon: TargetIcon },
  { href: "/games/casual", label: "Adventure", icon: CompassIcon },
  { href: "/tag/tap", label: "Clicker", icon: CursorIcon }
];

function NavList({ expanded, onNavigate }: { expanded: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const user = useAuthUser();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;

  const row = ({ href, label, icon: Icon }: Item) => {
    const active = isActive(href);
    return (
      <Link
        key={`${label}-${href}`}
        href={href}
        onClick={onNavigate}
        title={expanded ? undefined : label}
        aria-current={active ? "page" : undefined}
        className={`mx-2 flex h-10 items-center gap-3 rounded-lg px-2 text-[13.5px] font-semibold transition ${
          active
            ? "bg-white/[0.1] text-white"
            : "text-white/70 hover:bg-white/[0.07] hover:text-white"
        } ${expanded ? "" : "justify-center px-0"}`}
      >
        <Icon className="h-5 w-5 shrink-0" />
        {expanded && <span className="truncate">{label}</span>}
      </Link>
    );
  };

  return (
    <nav aria-label="Sidebar" className="flex h-full flex-col overflow-y-auto overflow-x-hidden py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="space-y-0.5">{mainItems.map(row)}</div>
      <div className="mx-3 my-2.5 border-t border-white/[0.07]" />
      {expanded && (
        <p className="px-4 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/40">
          Categories
        </p>
      )}
      <div className="space-y-0.5">{categoryItems.map(row)}</div>
      <div className="mx-3 my-2.5 border-t border-white/[0.07]" />
      <div className="mt-auto space-y-0.5">
        {row({ href: "/developer", label: "Developer", icon: CodeIcon })}
        {row({ href: "/developer/submit", label: "Submit Game", icon: SparkleIcon })}
        {user
          ? row({ href: "/profile", label: user.name || "Profile", icon: UserIcon })
          : row({ href: "/login", label: "Log in", icon: UserIcon })}
      </div>
    </nav>
  );
}

/**
 * CrazyGames-style left menu: slim 56px icon rail on lg+ that expands to
 * 220px on hover or hamburger toggle (content shifts via --kd-sidebar),
 * and a slide-in drawer below lg.
 */
export default function Sidebar() {
  const pathname = usePathname();
  const [pinned, setPinned] = useState(false);
  const [hover, setHover] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const expanded = pinned || hover;

  useEffect(() => {
    document.documentElement.style.setProperty("--kd-sidebar", expanded ? "220px" : "56px");
  }, [expanded]);

  useEffect(() => {
    const onToggle = () => {
      if (window.innerWidth < 1024) setDrawer((v) => !v);
      else setPinned((v) => !v);
    };
    window.addEventListener("kd:sidebar-toggle", onToggle);
    return () => window.removeEventListener("kd:sidebar-toggle", onToggle);
  }, []);

  useEffect(() => setDrawer(false), [pathname]);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawer]);

  return (
    <>
      {/* Desktop slim rail */}
      <aside
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className={`fixed bottom-0 left-0 top-[52px] z-30 hidden border-r border-white/[0.06] bg-[#111116] transition-[width] duration-300 ease-out lg:block ${
          expanded ? "w-[220px]" : "w-14"
        }`}
      >
        <NavList expanded={expanded} />
      </aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? "" : "pointer-events-none"}`} aria-hidden={!drawer}>
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setDrawer(false)}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${drawer ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute inset-y-0 left-0 flex w-[260px] flex-col bg-[#111116] ease-out ${
            drawer
              ? "visible translate-x-0 [transition:transform_300ms]"
              : "invisible -translate-x-full [transition:transform_300ms,visibility_0s_300ms]"
          }`}
        >
          <div className="flex h-[52px] shrink-0 items-center gap-2 border-b border-white/[0.06] px-3">
            <LogoMark size={28} />
            <span className="text-[15px] font-bold text-white">
              {brand.nameParts[0]}
              <span className="text-violet-400">{brand.nameParts[1]}</span>
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawer(false)}
              className="ml-auto flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="min-h-0 flex-1">
            <NavList expanded onNavigate={() => setDrawer(false)} />
          </div>
        </aside>
      </div>
    </>
  );
}
