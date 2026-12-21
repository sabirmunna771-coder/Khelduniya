"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { isDemoMode, logout, type AuthUser } from "@/lib/auth";
import { AlertIcon, CheckIcon, EyeIcon, LockIcon, ShieldIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";

export const inputClass =
  "w-full rounded-2xl bg-white/[0.06] px-4 py-3.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10 outline-none backdrop-blur transition placeholder:text-muted/70 focus:bg-white/[0.09] focus:ring-2 focus:ring-cyan2/80";
export const labelClass = "mb-1.5 block text-[13px] font-extrabold text-blue-100";
export const fieldErrorClass = "mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-rose-300";

/** Premium glass card shell shared by login / register / forgot-password. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="relative mx-auto w-full max-w-md py-10 sm:py-14">
      <div className="pointer-events-none absolute -top-6 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-violet-600/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-44 w-56 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="glass animate-rise relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet2 via-cyan2 to-gold" />
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="heading-3d mt-5 text-center font-heading text-3xl font-black tracking-tight text-white">
          {title}
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-relaxed text-blue-100/80">
          {subtitle}
        </p>
        <div className="mt-7">{children}</div>
        <div className="mt-6 border-t border-white/[0.08] pt-5 text-center text-sm text-muted">
          {footer}
        </div>
        {isDemoMode && (
          <p className="mt-4 flex items-start justify-center gap-1.5 text-center text-xs leading-relaxed text-muted/90">
            <ShieldIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
            Demo account stored on this device until API launch
          </p>
        )}
      </div>
    </div>
  );
}

export function FormAlert({ kind, message }: { kind: "error" | "success"; message: string }) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={`animate-pop flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold ring-1 ${
        kind === "error"
          ? "bg-rose-500/10 text-rose-100 ring-rose-400/40"
          : "bg-emerald-500/10 text-emerald-100 ring-emerald-400/40"
      }`}
    >
      {kind === "error" ? (
        <AlertIcon className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
      ) : (
        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
      )}
      <span>{message}</span>
    </div>
  );
}

export function PasswordField({
  id,
  label,
  value,
  onChange,
  error,
  autoComplete,
  placeholder
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete: string;
  placeholder?: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <LockIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder ?? "Your password"}
          aria-invalid={Boolean(error)}
          className={`${inputClass} pl-11 pr-12`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-white/10 hover:text-white"
        >
          <EyeIcon className="h-5 w-5" off={visible} />
        </button>
      </div>
      {error && (
        <p className={fieldErrorClass}>
          <AlertIcon className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

/** Shown on auth pages when a session already exists. */
export function AlreadySignedIn({ user, next }: { user: AuthUser; next: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <div className="space-y-4 text-center">
      <p className="text-sm leading-relaxed text-blue-100/85">
        You are signed in as <span className="font-extrabold text-white">{user.name}</span>
        <span className="block text-muted">{user.email}</span>
      </p>
      <Link
        href={next}
        className="btn-gold block rounded-full px-6 py-3.5 font-heading text-sm font-black"
      >
        Continue
      </Link>
      <div className="flex items-center justify-center gap-4 text-sm font-bold">
        <Link href="/profile" className="text-cyan-300 transition hover:text-cyan-200">
          View profile
        </Link>
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            await logout();
            router.refresh();
          }}
          className="text-muted transition hover:text-white disabled:opacity-60"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}

/** Guard prompt for pages that need an account. */
export function SignInPrompt({
  title,
  message,
  next
}: {
  title: string;
  message: string;
  next: string;
}) {
  return (
    <div className="glass animate-rise relative mx-auto mt-8 max-w-lg overflow-hidden rounded-[2rem] p-8 text-center sm:p-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet2 via-cyan2 to-gold" />
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-gradient-to-br from-violet2 to-cyan2 text-white shadow-[0_14px_34px_rgba(2,8,26,0.5)] ring-1 ring-white/25">
        <LockIcon className="h-7 w-7" />
      </span>
      <h2 className="heading-3d-sm mt-4 font-heading text-2xl font-black text-white">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-blue-100/80">{message}</p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className="btn-gold w-full rounded-full px-7 py-3.5 font-heading text-sm font-black sm:w-auto"
        >
          Sign in
        </Link>
        <Link
          href={`/register?next=${encodeURIComponent(next)}`}
          className="btn-brand w-full rounded-full px-7 py-3.5 font-heading text-sm font-black text-white sm:w-auto"
        >
          Create account
        </Link>
      </div>
      {isDemoMode && (
        <p className="mt-5 text-xs text-muted">
          Demo account stored on this device until API launch
        </p>
      )}
    </div>
  );
}
