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
    <div className="py-4">
      <PageHeader
        title={title}
        subtitle={subtitle}
        icon={icon}
        iconClass={iconClass}
        crumbs={[{ label: title }]}
        path={path}
      >
        <p className="mt-3">
          <span className="chip !bg-white/[0.07]">{list.length} free games - no download</span>
        </p>
      </PageHeader>

      <div className={`mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7 ${rankBadges ? "gap-y-9" : ""}`}>
        {list.map((g, i) => (
          <div key={g.slug} className="relative">
            {rankBadges && (
              <span className="absolute -top-7 left-1 z-10 flex items-center gap-1.5 rounded-full bg-[#23232b] py-1 pl-1 pr-2.5 text-xs font-semibold text-white ring-1 ring-white/15">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[11px] font-bold text-black">{i + 1}</span>
                Rank
              </span>
            )}
            <GameCard game={g} index={i} />
          </div>
        ))}
      </div>

      <div className="mt-8">
        <HouseAd slot="leaderboard" />
      </div>

      <div className="mt-8">
        <ExplorePages exclude={path} heading="More pages to explore" />
      </div>
    </div>
  );
}
