/**
 * Public developer profiles for the seeded test developers.
 *
 * Single source of truth linking the three test accounts across the app:
 * demo auth seeds them with these stable ids/usernames (see lib/auth.ts),
 * catalogue games attribute to them via `developerUsername` (lib/games.ts),
 * their published games appear in My Games (lib/developer.ts), and each has
 * a public profile at /developer/[username].
 */

export interface DeveloperProfile {
  /** Stable auth user id, e.g. "test-ali-raza". */
  id: string;
  /** URL slug for /developer/[username]. */
  username: string;
  name: string;
  email: string;
  bio: string;
  /** ISO date the developer joined KhelDuniya. */
  memberSince: string;
  /** Avatar colour pair (first colour used flat in chrome). */
  gradient: [string, string];
}

export const testDevelopers: DeveloperProfile[] = [
  {
    id: "test-ali-raza",
    username: "ali-raza",
    name: "Ali Raza",
    email: "ali@khelduniya.test",
    bio: "Indie developer building fast, friendly arcade and memory games that run instantly in your browser.",
    memberSince: "2026-11-02",
    gradient: ["#16A34A", "#06B6D4"]
  },
  {
    id: "test-sara-khan",
    username: "sara-khan",
    name: "Sara Khan",
    email: "sara@khelduniya.test",
    bio: "Casual game maker focused on bright, tap-friendly games anyone can pick up in seconds.",
    memberSince: "2026-11-18",
    gradient: ["#DB2777", "#F59E0B"]
  },
  {
    id: "test-hamza-malik",
    username: "hamza-malik",
    name: "Hamza Malik",
    email: "hamza@khelduniya.test",
    bio: "HTML5 developer crafting classic arcade challenges with a modern, polished look.",
    memberSince: "2026-12-01",
    gradient: ["#4F46E5", "#06B6D4"]
  }
];

export function getDeveloperByUsername(username: string): DeveloperProfile | undefined {
  return testDevelopers.find((d) => d.username === username);
}

export function getDeveloperById(id: string): DeveloperProfile | undefined {
  return testDevelopers.find((d) => d.id === id);
}

export function getDeveloperByEmail(email: string): DeveloperProfile | undefined {
  const normalized = email.trim().toLowerCase();
  return testDevelopers.find((d) => d.email === normalized);
}

/** Resolve a signed-in user to a test-developer profile, if they are one. */
export function testDeveloperForUser(
  user: { id: string; email: string } | null | undefined
): DeveloperProfile | undefined {
  if (!user) return undefined;
  return getDeveloperById(user.id) ?? getDeveloperByEmail(user.email);
}
