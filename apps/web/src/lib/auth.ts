/**
 * KhelDuniya account service (Milestone 2).
 *
 * Two adapters behind one interface:
 *  - API adapter: used when NEXT_PUBLIC_API_URL is set. Talks to the Laravel
 *    API at `${NEXT_PUBLIC_API_URL}/api/v1/auth/*` with a Sanctum bearer token.
 *  - Demo adapter: default until the API launches. Accounts live in this
 *    browser's localStorage only. Passwords are never stored in plaintext:
 *    each user record keeps a random salt + SHA-256(salt:password) hash
 *    (crypto.subtle). This is a device-local demo, not real security — the
 *    UI says so wherever it matters.
 *
 * Components should call these functions and listen for AUTH_CHANGE_EVENT
 * (or use the useAuthUser hook in components/auth/useAuthUser.ts).
 */

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "player" | "developer" | "admin";
  createdAt: string;
}

export const AUTH_CHANGE_EVENT = "kd-auth-change";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

/** True when no Laravel API is configured and accounts are device-local. */
export const isDemoMode = API_BASE.length === 0;

const DEMO_USERS_KEY = "kd_demo_users";
const SESSION_KEY = "kd_session";
const API_TOKEN_KEY = "kd_api_token";
const API_USER_KEY = "kd_api_user";

interface DemoUserRecord extends AuthUser {
  salt: string;
  passwordHash: string;
}

export class AuthError extends Error {}

function emitChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT));
  }
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

/* ------------------------------------------------------------------ */
/* Demo adapter                                                        */
/* ------------------------------------------------------------------ */

function readDemoUsers(): DemoUserRecord[] {
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as DemoUserRecord[]) : [];
  } catch {
    return [];
  }
}

function writeDemoUsers(users: DemoUserRecord[]) {
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
}

function randomHex(bytes: number): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return Array.from(buf, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(salt: string, password: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("");
}

function toAuthUser(record: DemoUserRecord): AuthUser {
  const { salt: _salt, passwordHash: _hash, ...user } = record;
  return user;
}

function setDemoSession(userId: string | null) {
  if (userId) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId }));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
  emitChange();
}

function demoCurrentUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const { userId } = JSON.parse(raw) as { userId?: string };
    const record = readDemoUsers().find((u) => u.id === userId);
    return record ? toAuthUser(record) : null;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* API adapter                                                         */
/* ------------------------------------------------------------------ */

interface ApiAuthPayload {
  user?: Partial<AuthUser> & { id: string | number };
  token?: string;
  data?: ApiAuthPayload | (Partial<AuthUser> & { id: string | number });
  message?: string;
}

function cacheApiUser(user: AuthUser | null) {
  if (user) localStorage.setItem(API_USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(API_USER_KEY);
}

function apiCurrentUser(): AuthUser | null {
  try {
    if (!localStorage.getItem(API_TOKEN_KEY)) return null;
    const raw = localStorage.getItem(API_USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function unwrapUser(payload: ApiAuthPayload): AuthUser | null {
  const candidate = (payload.user ??
    (payload.data && "user" in payload.data
      ? payload.data.user
      : payload.data)) as (Partial<AuthUser> & { id: string | number }) | undefined;
  if (!candidate || candidate.id === undefined || !candidate.email) return null;
  return {
    id: String(candidate.id),
    name: candidate.name ?? "Player",
    email: candidate.email,
    role: candidate.role ?? "player",
    createdAt: candidate.createdAt ?? new Date().toISOString()
  };
}

function unwrapToken(payload: ApiAuthPayload): string | null {
  if (payload.token) return payload.token;
  if (payload.data && "token" in payload.data) return payload.data.token ?? null;
  return null;
}

async function apiRequest(
  path: string,
  init: RequestInit = {}
): Promise<ApiAuthPayload> {
  let response: Response;
  try {
    const token = localStorage.getItem(API_TOKEN_KEY);
    response = await fetch(`${API_BASE}/api/v1${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(init.headers ?? {})
      }
    });
  } catch {
    throw new AuthError(
      "We could not reach the KhelDuniya server. Check your connection and try again."
    );
  }

  const payload = (await response.json().catch(() => ({}))) as ApiAuthPayload & {
    errors?: Record<string, string[]>;
  };

  if (!response.ok) {
    const firstFieldError = payload.errors
      ? Object.values(payload.errors)[0]?.[0]
      : undefined;
    throw new AuthError(
      firstFieldError ??
        payload.message ??
        "Something went wrong. Please try again."
    );
  }
  return payload;
}

function storeApiSession(payload: ApiAuthPayload): AuthUser {
  const user = unwrapUser(payload);
  const token = unwrapToken(payload);
  if (!user) throw new AuthError("The server sent an unexpected response. Please try again.");
  if (token) localStorage.setItem(API_TOKEN_KEY, token);
  cacheApiUser(user);
  emitChange();
  return user;
}

/* ------------------------------------------------------------------ */
/* Public interface                                                    */
/* ------------------------------------------------------------------ */

/** Signed-in user, synchronously (demo session or cached API profile). */
export function currentUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  return isDemoMode ? demoCurrentUser() : apiCurrentUser();
}

/** Refresh the profile from the API (no-op in demo mode). */
export async function refreshCurrentUser(): Promise<AuthUser | null> {
  if (isDemoMode) return demoCurrentUser();
  if (!localStorage.getItem(API_TOKEN_KEY)) return null;
  try {
    const payload = await apiRequest("/auth/me");
    const user = unwrapUser(payload);
    cacheApiUser(user);
    emitChange();
    return user;
  } catch {
    return apiCurrentUser();
  }
}

export async function register(input: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  const name = input.name.trim();
  const email = normalizeEmail(input.email);
  if (name.length < 2) throw new AuthError("Please enter your name (at least 2 characters).");
  if (!isValidEmail(email)) throw new AuthError("Please enter a valid email address.");
  if (input.password.length < 8)
    throw new AuthError("Password must be at least 8 characters long.");

  if (!isDemoMode) {
    return storeApiSession(
      await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password: input.password })
      })
    );
  }

  const users = readDemoUsers();
  if (users.some((u) => u.email === email)) {
    throw new AuthError("An account with this email already exists on this device. Try signing in.");
  }
  const salt = randomHex(16);
  const record: DemoUserRecord = {
    id: `demo-${randomHex(8)}`,
    name,
    email,
    role: "player",
    createdAt: new Date().toISOString(),
    salt,
    passwordHash: await hashPassword(salt, input.password)
  };
  writeDemoUsers([...users, record]);
  setDemoSession(record.id);
  return toAuthUser(record);
}

export async function login(input: {
  email: string;
  password: string;
}): Promise<AuthUser> {
  const email = normalizeEmail(input.email);
  if (!isValidEmail(email)) throw new AuthError("Please enter a valid email address.");
  if (!input.password) throw new AuthError("Please enter your password.");

  if (!isDemoMode) {
    return storeApiSession(
      await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password: input.password })
      })
    );
  }

  const record = readDemoUsers().find((u) => u.email === email);
  if (!record) {
    throw new AuthError(
      "No account with this email exists on this device yet. Create an account first."
    );
  }
  const hash = await hashPassword(record.salt, input.password);
  if (hash !== record.passwordHash) {
    throw new AuthError("That password does not match this account. Please try again.");
  }
  setDemoSession(record.id);
  return toAuthUser(record);
}

export async function logout(): Promise<void> {
  if (isDemoMode) {
    setDemoSession(null);
    return;
  }
  try {
    await apiRequest("/auth/logout", { method: "POST" });
  } catch {
    // Best effort: the local session is cleared either way.
  }
  localStorage.removeItem(API_TOKEN_KEY);
  cacheApiUser(null);
  emitChange();
}

export async function updateProfile(input: { name: string }): Promise<AuthUser> {
  const name = input.name.trim();
  if (name.length < 2) throw new AuthError("Display name must be at least 2 characters.");
  const user = currentUser();
  if (!user) throw new AuthError("You are not signed in.");

  if (!isDemoMode) {
    const payload = await apiRequest("/auth/me", {
      method: "PATCH",
      body: JSON.stringify({ name })
    });
    const updated = unwrapUser(payload) ?? { ...user, name };
    cacheApiUser(updated);
    emitChange();
    return updated;
  }

  const users = readDemoUsers();
  const next = users.map((u) => (u.id === user.id ? { ...u, name } : u));
  writeDemoUsers(next);
  emitChange();
  return { ...user, name };
}

/**
 * Ask for a password-reset email. Always resolves with a friendly message
 * (never reveals whether the email is registered).
 */
export async function requestPasswordReset(email: string): Promise<string> {
  const normalized = normalizeEmail(email);
  if (!isValidEmail(normalized)) throw new AuthError("Please enter a valid email address.");

  if (!isDemoMode) {
    const payload = await apiRequest("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email: normalized })
    });
    return (
      payload.message ??
      "If an account exists for this email, a password reset link is on its way."
    );
  }

  return "Demo mode cannot send email yet, so no reset link was sent. Your demo account and password live only on this device until the API launches.";
}

/** First letter used for the avatar chip. */
export function avatarInitial(user: Pick<AuthUser, "name" | "email">): string {
  const source = user.name.trim() || user.email.trim();
  return (source[0] ?? "K").toUpperCase();
}
