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
      <h2 className="font-heading text-xl font-black tracking-tight text-white sm:text-2xl">{heading}</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {pages.map((p, i) => {
          const Icon = pageIcons[p.href] ?? PlayIcon;
          return (
            <Link
              key={p.href}
              href={p.href}
              style={{ animationDelay: `${i * 60}ms` }}
              className="animate-rise group relative overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-white/[0.09] to-white/[0.03] p-4 shadow-[0_16px_38px_rgba(2,8,26,0.45)] ring-1 ring-white/10 transition duration-300 hover:-translate-y-1.5 hover:ring-cyan2/60 sm:p-5"
            >
              <span className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${p.gradient} opacity-25 blur-2xl transition group-hover:opacity-50`} />
              <span className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${p.gradient} text-white shadow-lg ring-1 ring-white/25 transition duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                <Icon className="h-6 w-6" />
              </span>
              <span className="relative mt-3.5 flex items-center gap-1 font-heading text-base font-extrabold text-white sm:text-lg">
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
