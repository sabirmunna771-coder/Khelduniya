"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { brand } from "@/lib/brand";
import { formatPlays, games } from "@/lib/games";
import { track } from "@/lib/analytics";
import { LogoMark } from "./Logo";
import { avatarInitial, logout } from "@/lib/auth";
import { useAuthUser } from "./auth/useAuthUser";
import {
  BoltIcon, ChevronDownIcon, ClockIcon, CodeIcon, GamepadIcon, GridIcon,
  HeartIcon, HomeIcon, LogoutIcon, MenuIcon, PlayIcon, SearchIcon, StarIcon, UserIcon
} from "./icons";

function SearchBox() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return games
      .filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.category.includes(q) ||
          g.tags.some((t) => t.includes(q))
      )
      .slice(0, 6);
  }, [query]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    track("search", { query: q });
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <form onSubmit={submit} className="relative w-full" role="search">
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-[18px] w-[18px] -translate-y-1/2 text-white/45" />
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          blurTimer.current = setTimeout(() => setOpen(false), 150);
        }}
        type="search"
        placeholder="Search games and categories"
        aria-label="Search games"
        className="h-9 w-full rounded-full bg-[#23232b] pl-10 pr-4 text-sm font-medium text-white ring-1 ring-white/[0.06] outline-none transition placeholder:text-white/40 focus:bg-[#2a2a33] focus:ring-white/20"
      />
      {open && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl bg-[#1c1c22] p-1.5 shadow-2xl ring-1 ring-white/10">
          {suggestions.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/game/${g.slug}`}
                onClick={() => {
                  if (blurTimer.current) clearTimeout(blurTimer.current);
                  setOpen(false);
                  track("game_card_click", { slug: g.slug, source: "search_suggestion" });
                }}
                className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-white transition hover:bg-white/[0.07]"
              >
                <span
                  className="flex h-9 w-12 shrink-0 items-center justify-center rounded-md ring-1 ring-white/15"
                  style={{ background: `linear-gradient(135deg, ${g.gradient[0]}, ${g.gradient[1]})` }}
                >
                  <PlayIcon className="h-4 w-4 text-white" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{g.title}</span>
                  <span className="block text-xs capitalize text-white/50">
                    {g.category} - {g.buildPath ? "playable now" : "coming soon"}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-amber-400">
                  <StarIcon className="h-3.5 w-3.5" /> {g.rating.toFixed(1)}
                </span>
                <span className="hidden shrink-0 text-xs text-white/45 sm:inline">{formatPlays(g.plays)} plays</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

const textNav = [
  { href: "/games", label: "Games" },
  { href: "/categories", label: "Categories" },
  { href: "/trending", label: "Trending" },
  { href: "/new", label: "New" },
  { href: "/popular", label: "Popular" }
];

const bottomNavBase = [
  { href: "/", label: "Home", icon: HomeIcon },
  { href: "/games", label: "Games", icon: GamepadIcon },
  { href: "/categories", label: "Categories", icon: GridIcon },
  { href: "/playable", label: "Playable", icon: BoltIcon }
];

function AccountMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const user = useAuthUser();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (user === undefined) return <span className="h-9 w-[76px] shrink-0" aria-hidden="true" />;

  if (!user) {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(pathname || "/")}`}
        className="flex h-9 shrink-0 items-center rounded-full bg-[#84e33d] px-3.5 text-sm font-bold text-[#14260a] transition hover:bg-[#95ef52] sm:px-4"
      >
        Log in
      </Link>
    );
  }

  const menuItems = [
    { href: "/profile", label: "Profile", icon: UserIcon },
    { href: "/developer/games", label: "Developer / My Games", icon: CodeIcon },
    { href: "/favorites", label: "Favorites", icon: HeartIcon },
    { href: "/recent", label: "Recently played", icon: ClockIcon }
  ];

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-9 items-center gap-1.5 rounded-full bg-white/[0.07] py-1 pl-1 pr-2 ring-1 ring-white/10 transition hover:bg-white/[0.12]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 font-heading text-xs font-black text-white">
          {avatarInitial(user)}
        </span>
        <span className="hidden max-w-[7rem] truncate text-sm font-bold text-white md:inline">{user.name}</span>
        <ChevronDownIcon className={`h-4 w-4 text-white/50 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl bg-[#1c1c22] p-1.5 shadow-2xl ring-1 ring-white/10"
        >
          <div className="px-3 py-2.5">
            <p className="truncate font-heading text-sm font-black text-white">{user.name}</p>
            <p className="truncate text-xs text-white/50">{user.email}</p>
          </div>
          <div className="h-px bg-white/[0.07]" />
          {menuItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/[0.07] hover:text-white"
            >
              <Icon className="h-[18px] w-[18px] text-white/55" /> {label}
            </Link>
          ))}
          <div className="h-px bg-white/[0.07]" />
          <button
            type="button"
            role="menuitem"
            onClick={async () => {
              setOpen(false);
              await logout();
              router.push("/");
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold text-rose-300 transition hover:bg-rose-500/10"
          >
            <LogoutIcon className="h-[18px] w-[18px]" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const user = useAuthUser();
  const bottomNav = [
    ...bottomNavBase,
    user
      ? { href: "/profile", label: "Profile", icon: UserIcon }
      : { href: "/login", label: "Log in", icon: UserIcon }
  ];
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#141419]">
        <div className="mx-auto flex h-[52px] max-w-[1600px] items-center gap-2 px-3 sm:gap-3 md:px-4">
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => window.dispatchEvent(new CustomEvent("kd:sidebar-toggle"))}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/75 transition hover:bg-white/[0.08] hover:text-white"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <Link href="/" aria-label="KhelDuniya home" className="flex shrink-0 items-center gap-2">
            <LogoMark size={30} />
            <span className="hidden font-heading text-[17px] font-black tracking-tight text-white min-[420px]:block">
              {brand.nameParts[0]}
              <span className="text-cyan-300">{brand.nameParts[1]}</span>
            </span>
          </Link>
          <nav className="ml-2 hidden items-center gap-4 text-[13px] font-semibold text-white/65 xl:flex" aria-label="Main">
            {textNav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`transition hover:text-white ${isActive(href) ? "text-white" : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mx-auto w-full min-w-0 max-w-[560px] flex-1 px-1 sm:px-3">
            <SearchBox />
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <Link
              href="/favorites"
              aria-label="Favorites"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/[0.08] hover:text-white md:flex"
            >
              <HeartIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/recent"
              aria-label="Recently played"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/[0.08] hover:text-white md:flex"
            >
              <ClockIcon className="h-5 w-5" />
            </Link>
            <AccountMenu />
          </div>
        </div>
      </header>

      {/* Mobile bottom navigation: slim flat bar */}
      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.06] bg-[#141419] lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-5">
          {bottomNav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition ${
                isActive(href) ? "text-white" : "text-white/50 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
