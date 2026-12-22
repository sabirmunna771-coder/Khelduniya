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
  iconClass = "bg-violet-600",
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
    <div className="group flex items-end justify-between gap-4">
      <div className="flex items-center gap-2.5">
        {icon && (
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconClass} text-white [&>svg]:h-[18px] [&>svg]:w-[18px]`}>
            {icon}
          </span>
        )}
        <span>
          <h2 className="text-base font-bold leading-tight text-white">
            {title}
          </h2>
          {subtitle && <span className="mt-0.5 block text-xs font-medium text-white/50">{subtitle}</span>}
        </span>
      </div>
      {href && (
        <Link
          href={href}
          className="group flex shrink-0 items-center gap-0.5 text-[13px] font-semibold text-white/70 transition hover:text-white"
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
    <section className="relative mt-8" aria-label={title}>
      <SectionHeader title={title} subtitle={subtitle} icon={icon} iconClass={iconClass} href={href} />
      <div className="group/rail relative">
        <div
          ref={scroller}
          className="rail-scroll -mx-3 mt-2.5 flex snap-x gap-2 overflow-x-auto px-3 pb-1 sm:-mx-4 sm:px-4"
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
          className="absolute -left-1 top-[38%] z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white opacity-0 ring-1 ring-white/25 transition hover:bg-black/90 group-hover/rail:opacity-100 lg:flex"
        >
          <ChevronIcon dir="left" className="h-5 w-5" />
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label={`Scroll ${title} right`}
          className="absolute -right-1 top-[38%] z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white opacity-0 ring-1 ring-white/25 transition hover:bg-black/90 group-hover/rail:opacity-100 lg:flex"
        >
          <ChevronIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
