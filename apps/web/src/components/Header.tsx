"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, formatPlays, games } from "@/lib/games";
import { track } from "@/lib/analytics";
import { Logo } from "./Logo";
import { avatarInitial, logout } from "@/lib/auth";
import { useAuthUser } from "./auth/useAuthUser";
import { BoltIcon, ChevronDownIcon, ClockIcon, CodeIcon, FlameIcon, GamepadIcon, GridIcon, HeartIcon, HomeIcon, LogoutIcon, PlayIcon, SearchIcon, SparkleIcon, StarIcon, TrophyIcon, UserIcon } from "./icons";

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
    <form onSubmit={submit} className="group/search relative w-full" role="search">
      <span className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-violet2/0 via-cyan2/50 to-violet2/0 opacity-0 blur-md transition duration-300 group-focus-within/search:opacity-100" />
      <SearchIcon className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted transition group-focus-within/search:text-cyan-300" />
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
        placeholder="Search free games..."
        aria-label="Search games"
        className="relative w-full rounded-full bg-white/[0.07] py-3 pl-12 pr-4 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ring-1 ring-white/10 outline-none backdrop-blur transition placeholder:text-muted/80 focus:bg-white/[0.1] focus:ring-2 focus:ring-cyan2/80"
      />
      {open && suggestions.length > 0 && (
        <ul className="animate-pop absolute left-0 right-0 top-full z-50 mt-2.5 overflow-hidden rounded-3xl bg-[#0a1f47f2] p-1.5 shadow-[0_28px_60px_rgba(2,8,26,0.65)] ring-1 ring-white/15 backdrop-blur-xl">
          {suggestions.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/game/${g.slug}`}
                onClick={() => {
                  if (blurTimer.current) clearTimeout(blurTimer.current);
                  setOpen(false);
                  track("game_card_click", { slug: g.slug, source: "search_suggestion" });
                }}
                className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-white transition hover:bg-white/10"
              >
                <span
                  className="flex h-10 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/20"
                  style={{ background: `linear-gradient(135deg, ${g.gradient[0]}, ${g.gradient[1]})` }}
                >
                  <PlayIcon className="h-4 w-4 text-white drop-shadow" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{g.title}</span>
                  <span className="block text-xs capitalize text-muted">
                    {g.category} - {g.buildPath ? "playable now" : "coming soon"}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-gold">
                  <StarIcon className="h-3.5 w-3.5" /> {g.rating.toFixed(1)}
                </span>
                <span className="hidden shrink-0 text-xs text-muted sm:inline">{formatPlays(g.plays)} plays</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

const mainNav = [
  { href: "/games", label: "Games", icon: GamepadIcon, always: true },
  { href: "/categories", label: "Categories", icon: GridIcon, always: true },
  { href: "/trending", label: "Trending", icon: FlameIcon, always: false },
  { href: "/new", label: "New", icon: SparkleIcon, always: false },
  { href: "/popular", label: "Popular", icon: TrophyIcon, always: false },
  { href: "/recent", label: "Recent", icon: ClockIcon, always: false },
  { href: "/favorites", label: "Favorites", icon: HeartIcon, always: false }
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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  if (user === undefined) {
    return <span className="h-11 w-11 shrink-0" aria-hidden="true" />;
  }

  if (!user) {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(pathname || "/")}`}
        className="btn-gold flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 font-heading text-sm font-black sm:px-5"
      >
        <UserIcon className="h-5 w-5" />
        <span>Sign in</span>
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
        className="flex items-center gap-2 rounded-full bg-white/[0.07] py-1.5 pl-1.5 pr-2.5 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/[0.12]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet2 via-fuchsia-600 to-cyan2 font-heading text-sm font-black text-white ring-1 ring-white/30">
          {avatarInitial(user)}
        </span>
        <span className="hidden max-w-[7rem] truncate text-sm font-extrabold text-white md:inline">
          {user.name}
        </span>
        <ChevronDownIcon className={`h-4 w-4 text-muted transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          role="menu"
          className="animate-pop absolute right-0 top-full z-50 mt-2.5 w-64 overflow-hidden rounded-3xl bg-[#0a1f47f5] p-1.5 shadow-[0_28px_60px_rgba(2,8,26,0.65)] ring-1 ring-white/15 backdrop-blur-xl"
        >
          <div className="px-3.5 py-3">
            <p className="truncate font-heading text-sm font-black text-white">{user.name}</p>
            <p className="truncate text-xs text-muted">{user.email}</p>
          </div>
          <div className="h-px bg-white/[0.08]" />
          {menuItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-bold text-blue-100 transition hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-5 w-5 text-cyan-300" /> {label}
            </Link>
          ))}
          <div className="h-px bg-white/[0.08]" />
          <button
            type="button"
            role="menuitem"
            onClick={async () => {
              setOpen(false);
              await logout();
              router.push("/");
            }}
            className="flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left text-sm font-bold text-rose-200 transition hover:bg-rose-500/15"
          >
            <LogoutIcon className="h-5 w-5" /> Sign out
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
      : { href: "/login", label: "Sign in", icon: UserIcon }
  ];
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="sticky top-0 z-40">
        <div className="border-b border-white/10 bg-[#061633d9] shadow-[0_12px_40px_rgba(2,8,26,0.45)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-3 sm:gap-6 sm:px-5">
            <Link href="/" aria-label="KhelDuniya home" className="shrink-0 transition hover:scale-[1.03]">
              <Logo compact />
            </Link>
            <div className="hidden max-w-xl flex-1 sm:block">
              <SearchBox />
            </div>
            <nav className="ml-auto flex items-center gap-1 text-sm font-semibold sm:gap-1.5" aria-label="Main">
              {mainNav.map(({ href, label, icon: Icon, always }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`${always ? "flex" : "hidden lg:flex"} items-center gap-1.5 rounded-full px-3 py-2.5 transition ${
                    isActive(href)
                      ? "bg-gradient-to-r from-violet2 to-cyan2 text-white shadow-[0_8px_24px_rgba(109,40,217,0.45)]"
                      : "text-muted hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="hidden xl:inline">{label}</span>
                </Link>
              ))}
            </nav>
            <AccountMenu />
          </div>
          <div className="px-3 pb-3 sm:hidden">
            <SearchBox />
          </div>
          <nav className="border-t border-white/[0.06]" aria-label="Categories">
            <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-3 py-2 sm:px-5">
              <Link
                href="/categories"
                aria-current={pathname === "/categories" ? "page" : undefined}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-extrabold transition ${
                  pathname === "/categories"
                    ? "bg-white text-ink shadow-lg"
                    : "bg-white/[0.06] text-white ring-1 ring-white/10 hover:bg-white/[0.12]"
                }`}
              >
                All Categories
              </Link>
              {categories.map((c) => {
                const active = pathname === `/games/${c.slug}`;
                return (
                  <Link
                    key={c.slug}
                    href={`/games/${c.slug}`}
                    aria-current={active ? "page" : undefined}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-bold transition ${
                      active
                        ? "bg-gradient-to-r from-violet2 to-cyan2 text-white shadow-[0_8px_22px_rgba(6,182,212,0.4)]"
                        : "text-muted hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {c.name}
                  </Link>
                );
              })}
              <Link
                href="/playable"
                className="btn-gold ml-1 flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-black"
              >
                <PlayIcon className="h-3.5 w-3.5" /> Playable Now
              </Link>
            </div>
          </nav>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-cyan2/70 to-transparent" />
      </header>

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Mobile"
        className="fixed inset-x-3 bottom-3 z-40 rounded-[1.6rem] bg-[#081c42eb] shadow-[0_20px_50px_rgba(2,8,26,0.7)] ring-1 ring-white/15 backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-5">
          {bottomNav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-[1.6rem] py-2 text-[10px] font-extrabold transition ${
                isActive(href) ? "text-cyan-300" : "text-muted hover:text-white"
              }`}
            >
              <span className={`flex h-8 w-12 items-center justify-center rounded-full transition ${isActive(href) ? "bg-gradient-to-r from-violet2 to-cyan2 text-white shadow-[0_8px_20px_rgba(109,40,217,0.5)]" : ""}`}>
                <Icon className="h-5 w-5" />
              </span>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
