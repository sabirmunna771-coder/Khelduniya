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
  color: string;
}

/** The main discovery pages of the portal, used for entry cards and cross-links. */
export const sitePages: SitePage[] = [
  { href: "/games", label: "All Games", blurb: "Every free game in the catalogue, with filters and sorting", color: "bg-violet-600" },
  { href: "/categories", label: "Categories", blurb: "Puzzle, arcade, racing, board and casual collections", color: "bg-fuchsia-600" },
  { href: "/trending", label: "Trending", blurb: "What everyone is playing this week", color: "bg-orange-500" },
  { href: "/new", label: "New Games", blurb: "The freshest arrivals on KhelDuniya", color: "bg-amber-500" },
  { href: "/popular", label: "Most Popular", blurb: "Highest rated by our players", color: "bg-yellow-500" },
  { href: "/playable", label: "Playable Now", blurb: "Games that run in your browser right this second", color: "bg-emerald-500" }
];
