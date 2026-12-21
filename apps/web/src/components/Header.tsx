"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { categories, games } from "@/lib/games";
import { track } from "@/lib/analytics";
import { Logo } from "./Logo";
import { ClockIcon, GridIcon, HeartIcon, SearchIcon } from "./icons";

function SearchBox({ autoFocus = false }: { autoFocus?: boolean }) {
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
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
      <input
        value={query}
        autoFocus={autoFocus}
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
        className="w-full rounded-full bg-surface py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-muted ring-1 ring-white/10 outline-none transition focus:ring-2 focus:ring-cyan2"
      />
      {open && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl bg-surface2 shadow-card ring-1 ring-white/15">
          {suggestions.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/game/${g.slug}`}
                onClick={() => {
                  if (blurTimer.current) clearTimeout(blurTimer.current);
                  setOpen(false);
                  track("game_card_click", { slug: g.slug, source: "search_suggestion" });
                }}
                className="flex items-center justify-between px-4 py-2.5 text-sm text-white transition hover:bg-white/10"
              >
                <span className="font-semibold">{g.title}</span>
                <span className="text-xs capitalize text-muted">
                  {g.category}
                  {g.buildPath ? " - playable" : " - coming soon"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2.5 sm:gap-5 sm:px-5">
        <Link href="/" aria-label="KhelDuniya home" className="shrink-0">
          <Logo compact />
        </Link>
        <div className="hidden max-w-xl flex-1 sm:block">
          <SearchBox />
        </div>
        <nav className="ml-auto flex items-center gap-1 text-sm font-semibold text-muted sm:gap-2" aria-label="Main">
          <Link href="/games" className="flex items-center gap-1.5 rounded-full px-2.5 py-2 transition hover:bg-white/10 hover:text-white">
            <GridIcon className="h-5 w-5" />
            <span className="hidden md:inline">All Games</span>
          </Link>
          <Link href="/recent" className="flex items-center gap-1.5 rounded-full px-2.5 py-2 transition hover:bg-white/10 hover:text-white">
            <ClockIcon className="h-5 w-5" />
            <span className="hidden md:inline">Recent</span>
          </Link>
          <Link href="/favorites" className="flex items-center gap-1.5 rounded-full px-2.5 py-2 transition hover:bg-white/10 hover:text-white">
            <HeartIcon className="h-5 w-5" />
            <span className="hidden md:inline">Favorites</span>
          </Link>
        </nav>
      </div>
      <div className="px-3 pb-2.5 sm:hidden">
        <SearchBox />
      </div>
      <nav className="border-t border-white/5" aria-label="Categories">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 py-1.5 sm:px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Link href="/games" className="shrink-0 rounded-full px-3 py-1.5 text-[13px] font-bold text-white transition hover:bg-white/10">
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/games/${c.slug}`}
              className="shrink-0 rounded-full px-3 py-1.5 text-[13px] font-bold text-muted transition hover:bg-white/10 hover:text-white"
            >
              {c.name}
            </Link>
          ))}
          <Link href="/search?q=playable" className="shrink-0 rounded-full bg-gradient-to-r from-violet2 to-cyan2 px-3 py-1.5 text-[13px] font-extrabold text-white">
            Playable Now
          </Link>
        </div>
      </nav>
    </header>
  );
}
