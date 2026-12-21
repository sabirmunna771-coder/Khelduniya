import Link from "next/link";
import { sitePages } from "@/lib/collections";
import {
  BoltIcon,
  ChevronIcon,
  FlameIcon,
  GamepadIcon,
  GridIcon,
  PlayIcon,
  SparkleIcon,
  TrophyIcon
} from "./icons";

const pageIcons: Record<string, typeof GridIcon> = {
  "/games": GamepadIcon,
  "/categories": GridIcon,
  "/trending": FlameIcon,
  "/new": SparkleIcon,
  "/popular": TrophyIcon,
  "/playable": BoltIcon
};

/** Entry cards linking to each dedicated discovery page. Used on the homepage and as cross-links at the foot of collection pages. */
export default function ExplorePages({
  exclude,
  heading = "Explore KhelDuniya"
}: {
  exclude?: string;
  heading?: string;
}) {
  const pages = sitePages.filter((p) => p.href !== exclude);
  return (
    <section aria-label={heading}>
      <h2 className="heading-3d-sm font-heading text-xl font-black tracking-tight text-white sm:text-[1.7rem]">{heading}</h2>
      <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-3">
        {pages.map((p, i) => {
          const Icon = pageIcons[p.href] ?? PlayIcon;
          return (
            <Link
              key={p.href}
              href={p.href}
              style={{ animationDelay: `${i * 60}ms` }}
              className="clay-card animate-rise group relative overflow-hidden rounded-[1.6rem] p-4 ring-1 ring-white/15 hover:ring-cyan2/70 sm:p-5"
            >
              <span className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${p.gradient} opacity-30 blur-2xl transition group-hover:opacity-60`} />
              <span className="shine-sweep" aria-hidden="true" />
              <span className="pointer-events-none absolute inset-x-4 top-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent" aria-hidden="true" />
              <span className={`icon-clay relative flex h-14 w-14 items-center justify-center rounded-[1.15rem] bg-gradient-to-br ${p.gradient} text-white ring-1 ring-white/40`}>
                <Icon className="relative h-7 w-7 drop-shadow-[0_3px_0_rgba(2,8,26,0.45)]" />
              </span>
              <span className="heading-3d-sm relative mt-4 flex items-center gap-1 font-heading text-base font-extrabold text-white sm:text-lg">
                {p.label}
                <ChevronIcon className="h-4 w-4 text-cyan-300 transition group-hover:translate-x-1" />
              </span>
              <span className="relative mt-1 block text-xs leading-relaxed text-muted sm:text-[13px]">{p.blurb}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
