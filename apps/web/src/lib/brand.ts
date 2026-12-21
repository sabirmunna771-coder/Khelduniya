/**
 * Single source of truth for branding.
 * Rename the portal by editing this file (plus logo.svg) only.
 */
export const brand = {
  name: "KhelDuniya",
  nameParts: ["Khel", "Duniya"] as const,
  tagline: "A World of Free Games",
  positioning: "Free games, no download. Poori duniya ke games, ek hi jagah.",
  domain: "khelduniya.gg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://khelduniya.gg",
  contactEmail: "hello@khelduniya.gg",
  colors: {
    ink: "#061633",
    surface: "#0B2149",
    violet: "#6D28D9",
    cyan: "#06B6D4",
    cyanLight: "#22C3EE",
    gold: "#FFB81C",
    coral: "#FF5A4E",
    lime: "#7ED321",
    muted: "#A8B8D8"
  }
} as const;
