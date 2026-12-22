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
      <h2 className="text-base font-bold text-white">{heading}</h2>
      <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-3">
        {pages.map((p) => {
          const Icon = pageIcons[p.href] ?? PlayIcon;
          return (
            <Link
              key={p.href}
              href={p.href}
              className="panel group relative rounded-lg p-4 transition hover:bg-[#212129]"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${p.color} text-white`}>
                <Icon className="h-6 w-6" />
              </span>
              <span className="mt-3 flex items-center gap-1 text-base font-bold text-white">
                {p.label}
                <ChevronIcon className="h-4 w-4 text-white/40 transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-white/55 sm:text-[13px]">{p.blurb}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
