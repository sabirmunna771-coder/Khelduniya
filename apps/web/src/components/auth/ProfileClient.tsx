"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { avatarInitial, isDemoMode, logout, updateProfile } from "@/lib/auth";
import { getFavorites, getRatingsCount, getRecent } from "@/lib/storage";
import {
  ClockIcon,
  CodeIcon,
  HeartIcon,
  LockIcon,
  LogoutIcon,
  MailIcon,
  SettingsIcon,
  ShieldIcon,
  StarIcon,
  UserIcon
} from "@/components/icons";
import PageHeader from "@/components/PageHeader";
import { FormAlert, SignInPrompt, inputClass, labelClass } from "./AuthShell";
import { useAuthUser } from "./useAuthUser";

export default function ProfileClient() {
  const router = useRouter();
  const user = useAuthUser();
  const [name, setName] = useState("");
  const [stats, setStats] = useState({ favorites: 0, recent: 0, ratings: 0 });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) setName(user.name);
    setStats({
      favorites: getFavorites().length,
      recent: getRecent().length,
      ratings: getRatingsCount()
    });
  }, [user]);

  if (user === undefined) {
    return <p className="py-10 text-center text-sm text-muted">Loading your profile...</p>;
  }

  if (!user) {
    return (
      <div className="py-4">
        <PageHeader
          title="Your profile"
          subtitle="Sign in to see your favorites, ratings and developer games in one place."
          icon={<UserIcon className="h-6 w-6" />}
          crumbs={[{ label: "Profile" }]}
          path="/profile"
        />
        <SignInPrompt
          title="Sign in to view your profile"
          message="Your favorites and recently played games are saved on this device. An account keeps them together and unlocks the developer portal."
          next="/profile"
        />
      </div>
    );
  }

  async function onSave(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setError("");
    setBusy(true);
    try {
      await updateProfile({ name });
      setMessage("Display name saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const statCards = [
    { href: "/favorites", label: "Favorites", value: stats.favorites, icon: HeartIcon, iconClass: "bg-rose-500" },
    { href: "/recent", label: "Recently played", value: stats.recent, icon: ClockIcon, iconClass: "bg-violet-600" },
    { href: "/games", label: "Games rated", value: stats.ratings, icon: StarIcon, iconClass: "bg-amber-500" }
  ];

  return (
    <div className="py-4">
      <PageHeader
        title="Your profile"
        subtitle="Manage your account, jump back into your games, or publish your own."
        icon={<UserIcon className="h-6 w-6" />}
        crumbs={[{ label: "Profile" }]}
        path="/profile"
      />

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <section className="panel rounded-lg p-5 sm:p-6" aria-label="Account">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-2xl font-bold text-white">
              {avatarInitial(user)}
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-xl font-bold text-white">{user.name}</h2>
              <p className="flex items-center gap-1.5 truncate text-sm text-muted">
                <MailIcon className="h-4 w-4 shrink-0" /> {user.email}
              </p>
              <span className="chip mt-2 !bg-white/[0.07] capitalize text-violet-200">
                {isDemoMode ? "Demo account" : `${user.role} account`}
              </span>
            </div>
          </div>

          <form onSubmit={onSave} className="mt-6 space-y-4">
            {message && <FormAlert kind="success" message={message} />}
            {error && <FormAlert kind="error" message={error} />}
            <div>
              <label htmlFor="display-name" className={labelClass}>
                Display name
              </label>
              <input
                id="display-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={60}
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              disabled={busy || name.trim() === user.name}
              className="btn-primary rounded-lg px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? "Saving..." : "Save changes"}
            </button>
          </form>

          <div className="mt-7 border-t border-white/[0.08] pt-5">
            <h3 className="flex items-center gap-2 text-base font-bold text-white">
              <SettingsIcon className="h-5 w-5 text-violet-300" /> Account settings
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {[
                { icon: LockIcon, label: "Change password" },
                { icon: MailIcon, label: "Email verification" },
                { icon: ShieldIcon, label: "Connected accounts (Google)" }
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="panel-soft flex items-center gap-3 rounded-lg px-4 py-3 text-white/70"
                >
                  <Icon className="h-5 w-5 shrink-0 text-muted" />
                  <span className="flex-1 font-semibold">{label}</span>
                  <span className="chip shrink-0 !bg-white/[0.07] text-amber-300">Coming with API launch</span>
                </li>
              ))}
            </ul>
            {isDemoMode && (
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Demo account stored on this device until API launch. Clearing browser data
                removes it; favorites and ratings on this device are kept separately.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={async () => {
              await logout();
              router.push("/");
            }}
            className="mt-6 flex items-center gap-2 rounded-lg bg-[#23232b] px-4 py-2.5 text-sm font-semibold text-rose-300 ring-1 ring-white/[0.08] transition hover:bg-rose-500/15"
          >
            <LogoutIcon className="h-5 w-5" /> Sign out
          </button>
        </section>

        <div className="space-y-4">
          <section className="grid grid-cols-3 gap-2" aria-label="Your stats">
            {statCards.map(({ href, label, value, icon: Icon, iconClass }) => (
              <Link
                key={label}
                href={href}
                className="panel group rounded-lg p-4 text-center transition hover:bg-[#212129]"
              >
                <span
                  className={`mx-auto flex h-10 w-10 items-center justify-center rounded-lg ${iconClass} text-white`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-2 block text-xl font-bold text-white">{value}</span>
                <span className="block text-[11px] font-medium text-white/50">
                  {label}
                </span>
              </Link>
            ))}
          </section>

          <section className="panel rounded-lg p-5 sm:p-6" aria-label="Developer">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-violet-600 text-white">
              <CodeIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-3 text-lg font-bold text-white">
              Publish your game
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white/60">
              Submit an HTML5 build, pass QA, test-launch to real players and grow with
              KhelDuniya.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/developer/submit"
                className="btn-primary rounded-lg px-5 py-2.5 text-sm font-semibold"
              >
                Submit a game
              </Link>
              <Link
                href="/developer/games"
                className="btn-secondary rounded-lg px-5 py-2.5 text-sm font-semibold"
              >
                My games
              </Link>
            </div>
          </section>

          <section className="panel rounded-lg p-5" aria-label="Quick links">
            <h3 className="text-base font-bold text-white">Quick links</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm font-semibold">
              {[
                { href: "/favorites", label: "Favorites" },
                { href: "/recent", label: "Recently played" },
                { href: "/playable", label: "Playable now" },
                { href: "/developer", label: "Developer portal" }
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-lg bg-[#23232b] px-3.5 py-2.5 text-white/80 ring-1 ring-white/[0.06] transition hover:bg-[#2a2a33] hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
