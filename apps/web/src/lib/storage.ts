const FAVORITES_KEY = "kd_favorites";
const RECENT_KEY = "kd_recent";
const RATINGS_KEY = "kd_ratings";

function readList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function getFavorites(): string[] {
  return readList(FAVORITES_KEY);
}

export function toggleFavorite(slug: string): boolean {
  const list = getFavorites();
  const exists = list.includes(slug);
  const next = exists ? list.filter((s) => s !== slug) : [slug, ...list];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  return !exists;
}

export function isFavorite(slug: string): boolean {
  return getFavorites().includes(slug);
}

export function getRecent(): string[] {
  return readList(RECENT_KEY);
}

export function pushRecent(slug: string) {
  const next = [slug, ...getRecent().filter((s) => s !== slug)].slice(0, 24);
  localStorage.setItem(RECENT_KEY, JSON.stringify(next));
}

export function getUserRating(slug: string): number {
  try {
    const raw = localStorage.getItem(RATINGS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    return map[slug] ?? 0;
  } catch {
    return 0;
  }
}

export function setUserRating(slug: string, stars: number) {
  try {
    const raw = localStorage.getItem(RATINGS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    map[slug] = stars;
    localStorage.setItem(RATINGS_KEY, JSON.stringify(map));
  } catch {
    // Storage may be unavailable in private mode; rating still shows for the session.
  }
}

/** How many games this device has rated (profile stat). */
export function getRatingsCount(): number {
  try {
    const raw = localStorage.getItem(RATINGS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    return Object.values(map).filter((v) => typeof v === "number" && v > 0).length;
  } catch {
    return 0;
  }
}
