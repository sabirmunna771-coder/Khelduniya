import { games, type Game } from "./games";

/** Named game collections, each backing its own dedicated page. */

export function playableGames(): Game[] {
  return games.filter((g) => g.buildPath);
}

export function trendingGames(): Game[] {
  return [...games].sort((a, b) => b.plays - a.plays);
}

export function newGames(): Game[] {
  return [...games].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function popularGames(): Game[] {
  return [...games].sort((a, b) => b.rating * b.ratingCount - a.rating * a.ratingCount);
}

export interface SitePage {
  href: string;
  label: string;
  blurb: string;
  gradient: string;
}

/** The main discovery pages of the portal, used for entry cards and cross-links. */
export const sitePages: SitePage[] = [
  { href: "/games", label: "All Games", blurb: "Every free game in the catalogue, with filters and sorting", gradient: "from-violet-600 to-cyan-500" },
  { href: "/categories", label: "Categories", blurb: "Puzzle, arcade, racing, board and casual collections", gradient: "from-fuchsia-600 to-violet-600" },
  { href: "/trending", label: "Trending", blurb: "What everyone is playing this week", gradient: "from-orange-500 to-rose-600" },
  { href: "/new", label: "New Games", blurb: "The freshest arrivals on KhelDuniya", gradient: "from-amber-500 to-orange-600" },
  { href: "/popular", label: "Most Popular", blurb: "Highest rated by our players", gradient: "from-yellow-500 to-amber-600" },
  { href: "/playable", label: "Playable Now", blurb: "Games that run in your browser right this second", gradient: "from-emerald-500 to-teal-500" }
];
