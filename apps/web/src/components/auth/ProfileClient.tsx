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
      <div className="py-6">
        <PageHeader
          title="Your profile"
          subtitle="Sign in to see your favorites, ratings and developer games in one place."
          icon={<UserIcon className="h-7 w-7" />}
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
    { href: "/favorites", label: "Favorites", value: stats.favorites, icon: HeartIcon, iconClass: "from-rose-500 to-pink-500" },
    { href: "/recent", label: "Recently played", value: stats.recent, icon: ClockIcon, iconClass: "from-cyan2 to-blue-600" },
    { href: "/games", label: "Games rated", value: stats.ratings, icon: StarIcon, iconClass: "from-amber-400 to-orange-500" }
  ];

  return (
    <div className="py-6">
      <PageHeader
        title="Your profile"
        subtitle="Manage your account, jump back into your games, or publish your own."
        icon={<UserIcon className="h-7 w-7" />}
        crumbs={[{ label: "Profile" }]}
        path="/profile"
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <section className="glass animate-rise rounded-[2rem] p-6 sm:p-8" aria-label="Account">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-violet2 via-fuchsia-600 to-cyan2 font-heading text-3xl font-black text-white shadow-[0_16px_36px_rgba(109,40,217,0.45)] ring-1 ring-white/30">
              {avatarInitial(user)}
            </span>
            <div className="min-w-0">
              <h2 className="heading-3d-sm truncate font-heading text-2xl font-black text-white">{user.name}</h2>
              <p className="flex items-center gap-1.5 truncate text-sm text-muted">
                <MailIcon className="h-4 w-4 shrink-0" /> {user.email}
              </p>
              <span className="chip mt-2 capitalize text-cyan-100">
                {isDemoMode ? "Demo account" : `${user.role} account`}
              </span>
            </div>
          </div>

          <form onSubmit={onSave} className="mt-7 space-y-4">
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
              className="btn-brand rounded-full px-7 py-3.5 font-heading text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? "Saving..." : "Save changes"}
            </button>
          </form>

          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <h3 className="flex items-center gap-2 font-heading text-base font-extrabold text-white">
              <SettingsIcon className="h-5 w-5 text-cyan-300" /> Account settings
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {[
                { icon: LockIcon, label: "Change password" },
                { icon: MailIcon, label: "Email verification" },
                { icon: ShieldIcon, label: "Connected accounts (Google)" }
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="glass-soft flex items-center gap-3 rounded-2xl px-4 py-3 text-blue-100/85"
                >
                  <Icon className="h-5 w-5 shrink-0 text-muted" />
                  <span className="flex-1 font-semibold">{label}</span>
                  <span className="chip shrink-0 text-gold">Coming with API launch</span>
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
            className="mt-7 flex items-center gap-2 rounded-full bg-white/[0.06] px-6 py-3 font-heading text-sm font-extrabold text-rose-200 ring-1 ring-rose-300/30 transition hover:bg-rose-500/15"
          >
            <LogoutIcon className="h-5 w-5" /> Sign out
          </button>
        </section>

        <div className="space-y-5">
          <section className="grid grid-cols-3 gap-3" aria-label="Your stats">
            {statCards.map(({ href, label, value, icon: Icon, iconClass }) => (
              <Link
                key={label}
                href={href}
                className="glass group rounded-[1.6rem] p-4 text-center transition hover:-translate-y-0.5"
              >
                <span
                  className={`mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${iconClass} text-white shadow-lg ring-1 ring-white/25 transition group-hover:scale-105`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-2.5 block font-heading text-2xl font-black text-white">{value}</span>
                <span className="block text-[11px] font-extrabold uppercase tracking-wide text-muted">
                  {label}
                </span>
              </Link>
            ))}
          </section>

          <section className="glass animate-rise relative overflow-hidden rounded-[2rem] p-6 sm:p-7" aria-label="Developer">
            <div className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full bg-violet-600/30 blur-3xl" />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet2 to-cyan2 text-white shadow-lg ring-1 ring-white/25">
              <CodeIcon className="h-6 w-6" />
            </span>
            <h3 className="relative mt-3 font-heading text-xl font-black text-white">
              Publish your game
            </h3>
            <p className="relative mt-1.5 text-sm leading-relaxed text-blue-100/80">
              Submit an HTML5 build, pass QA, test-launch to real players and grow with
              KhelDuniya.
            </p>
            <div className="relative mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/developer/submit"
                className="btn-gold rounded-full px-6 py-3 font-heading text-sm font-black"
              >
                Submit a game
              </Link>
              <Link
                href="/developer/games"
                className="rounded-full bg-white/[0.07] px-6 py-3 font-heading text-sm font-extrabold text-white ring-1 ring-white/15 transition hover:bg-white/[0.12]"
              >
                My games
              </Link>
            </div>
          </section>

          <section className="glass-soft rounded-[2rem] p-6" aria-label="Quick links">
            <h3 className="font-heading text-base font-extrabold text-white">Quick links</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm font-bold">
              {[
                { href: "/favorites", label: "Favorites" },
                { href: "/recent", label: "Recently played" },
                { href: "/playable", label: "Playable now" },
                { href: "/developer", label: "Developer portal" }
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-2xl bg-white/[0.05] px-4 py-3 text-blue-100 ring-1 ring-white/[0.08] transition hover:bg-white/[0.1] hover:text-white"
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
