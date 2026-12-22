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
  chip?: string;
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
  { href: "/games/puzzle", label: "Puzzle", icon: PuzzleIcon, chip: "bg-violet-600" },
  { href: "/games/arcade", label: "Arcade", icon: GamepadIcon, chip: "bg-cyan-600" },
  { href: "/games/racing", label: "Racing", icon: CarIcon, chip: "bg-orange-500" },
  { href: "/games/board", label: "Board & Cards", icon: DiceIcon, chip: "bg-rose-600" },
  { href: "/games/casual", label: "Casual", icon: SmileIcon, chip: "bg-emerald-600" },
  { href: "/games/arcade", label: "Action", icon: BoltIcon, chip: "bg-red-600" },
  { href: "/games/arcade", label: ".io", icon: GridIcon, chip: "bg-sky-600" },
  { href: "/tag/brain", label: "Word", icon: WordIcon, chip: "bg-amber-500" },
  { href: "/games/racing", label: "Sports", icon: BallIcon, chip: "bg-lime-600" },
  { href: "/games/arcade", label: "Shooting", icon: TargetIcon, chip: "bg-fuchsia-600" },
  { href: "/games/casual", label: "Adventure", icon: CompassIcon, chip: "bg-teal-600" },
  { href: "/tag/tap", label: "Clicker", icon: CursorIcon, chip: "bg-indigo-600" }
];

function NavList({ expanded, onNavigate }: { expanded: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const user = useAuthUser();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;

  const row = ({ href, label, icon: Icon, chip }: Item) => {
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
            ? "bg-violet-600 text-white"
            : "text-white/70 hover:bg-white/[0.07] hover:text-white"
        } ${expanded ? "" : "justify-center px-0"}`}
      >
        {chip ? (
          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-white ${chip}`}>
            <Icon className="h-4 w-4" />
          </span>
        ) : (
          <Icon className="h-5 w-5 shrink-0" />
        )}
        {expanded && <span className="truncate">{label}</span>}
      </Link>
    );
  };

  return (
    <nav aria-label="Sidebar" className="flex h-full flex-col overflow-y-auto overflow-x-hidden py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="space-y-0.5">{mainItems.map(row)}</div>
      <div className="mx-3 my-2.5 border-t border-white/[0.07]" />
      {expanded && (
        <p className="px-4 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/35">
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
        className={`fixed bottom-0 left-0 top-[52px] z-30 hidden border-r border-white/[0.06] bg-[#141419] transition-[width] duration-300 ease-out lg:block ${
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
          className={`absolute inset-y-0 left-0 flex w-[260px] flex-col bg-[#141419] shadow-2xl ease-out ${
            drawer
              ? "visible translate-x-0 [transition:transform_300ms]"
              : "invisible -translate-x-full [transition:transform_300ms,visibility_0s_300ms]"
          }`}
        >
          <div className="flex h-[52px] shrink-0 items-center gap-2 border-b border-white/[0.06] px-3">
            <LogoMark size={28} />
            <span className="font-heading text-[15px] font-black text-white">
              {brand.nameParts[0]}
              <span className="text-cyan-300">{brand.nameParts[1]}</span>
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
