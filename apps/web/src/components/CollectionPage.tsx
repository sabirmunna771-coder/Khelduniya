import type { ReactNode } from "react";
import type { Game } from "@/lib/games";
import GameCard from "./GameCard";
import HouseAd from "./HouseAd";
import PageHeader from "./PageHeader";
import ExplorePages from "./ExplorePages";

interface CollectionPageProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  iconClass: string;
  path: string;
  games: Game[];
  rankBadges?: boolean;
}

/** Shared layout for the dedicated collection pages: header, game grid, house ad, cross-links to the other pages. */
export default function CollectionPage({
  title,
  subtitle,
  icon,
  iconClass,
  path,
  games: list,
  rankBadges = false
}: CollectionPageProps) {
  return (
    <div className="py-6">
      <PageHeader
        title={title}
        subtitle={subtitle}
        icon={icon}
        iconClass={iconClass}
        crumbs={[{ label: title }]}
        path={path}
      >
        <p className="mt-4">
          <span className="chip text-white">{list.length} free games - no download</span>
        </p>
      </PageHeader>

      <div className={`mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6 ${rankBadges ? "gap-y-9 sm:gap-y-10" : ""}`}>
        {list.map((g, i) => (
          <div key={g.slug} className="relative">
            {rankBadges && (
              <span className="absolute -top-7 left-1 z-10 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 py-1 pl-1.5 pr-3 font-heading text-xs font-black text-white shadow-lg ring-1 ring-white/30">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3a2400]/85 text-[11px]">{i + 1}</span>
                Rank
              </span>
            )}
            <GameCard game={g} index={i} />
          </div>
        ))}
      </div>

      <div className="mt-10">
        <HouseAd slot="leaderboard" />
      </div>

      <div className="mt-12">
        <ExplorePages exclude={path} heading="More pages to explore" />
      </div>
    </div>
  );
}
