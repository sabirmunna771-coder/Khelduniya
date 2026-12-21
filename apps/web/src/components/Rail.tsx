"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Game } from "@/lib/games";
import GameCard from "./GameCard";
import { ChevronIcon } from "./icons";

export function SectionHeader({
  title,
  subtitle,
  icon,
  iconClass = "from-violet2 to-cyan2",
  href,
  hrefLabel = "View all"
}: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  iconClass?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex items-center gap-3">
        {icon && (
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${iconClass} text-white shadow-[0_10px_26px_rgba(109,40,217,0.45)] ring-1 ring-white/25`}>
            {icon}
          </span>
        )}
        <span>
          <h2 className="font-heading text-xl font-black leading-tight tracking-tight text-white sm:text-2xl">
            {title}
          </h2>
          {subtitle && <span className="mt-0.5 block text-[13px] font-medium text-muted">{subtitle}</span>}
        </span>
      </div>
      {href && (
        <Link
          href={href}
          className="group flex shrink-0 items-center gap-1 rounded-full bg-white/[0.06] px-3.5 py-2 text-[13px] font-extrabold text-cyan-200 ring-1 ring-white/10 transition hover:bg-white/[0.12] hover:text-white"
        >
          {hrefLabel}
          <ChevronIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export default function Rail({
  title,
  subtitle,
  games,
  icon,
  iconClass,
  href
}: {
  title: string;
  subtitle?: string;
  games: Game[];
  icon?: React.ReactNode;
  iconClass?: string;
  href?: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  if (games.length === 0) return null;

  function scrollBy(dir: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.75), behavior: "smooth" });
  }

  return (
    <section className="relative mt-12" aria-label={title}>
      <SectionHeader title={title} subtitle={subtitle} icon={icon} iconClass={iconClass} href={href} />
      <div className="group/rail relative">
        <div
          ref={scroller}
          className="rail-scroll -mx-3 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 pt-1 sm:-mx-5 sm:gap-4 sm:px-5"
        >
          {games.map((g, i) => (
            <div key={g.slug} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23.2%] xl:w-[15.9%]">
              <GameCard game={g} index={i} />
            </div>
          ))}
        </div>
        <button
          onClick={() => scrollBy(-1)}
          aria-label={`Scroll ${title} left`}
          className="glass absolute -left-2 top-[38%] z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white opacity-0 transition hover:scale-110 group-hover/rail:opacity-100 lg:flex"
        >
          <ChevronIcon dir="left" className="h-5 w-5" />
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label={`Scroll ${title} right`}
          className="glass absolute -right-2 top-[38%] z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white opacity-0 transition hover:scale-110 group-hover/rail:opacity-100 lg:flex"
        >
          <ChevronIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
