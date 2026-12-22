"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { isDemoMode, logout, type AuthUser } from "@/lib/auth";
import { AlertIcon, CheckIcon, EyeIcon, LockIcon, ShieldIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";

export const inputClass =
  "w-full rounded-lg bg-[#23232b] px-3.5 py-3 text-sm font-medium text-white ring-1 ring-white/[0.08] outline-none transition placeholder:text-white/35 focus:bg-[#2a2a33] focus:ring-2 focus:ring-violet-500";
export const labelClass = "mb-1.5 block text-[13px] font-semibold text-white/80";
export const fieldErrorClass = "mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-rose-300";

/** Flat panel shell shared by login / register / forgot-password. */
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
    <div className="mx-auto w-full max-w-md py-8 sm:py-12">
      <div className="panel rounded-lg p-5">
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="mt-5 text-center text-2xl font-bold text-white">
          {title}
        </h1>
        <p className="mx-auto mt-1.5 max-w-sm text-center text-sm leading-relaxed text-white/60">
          {subtitle}
        </p>
        <div className="mt-6">{children}</div>
        <div className="mt-6 border-t border-white/[0.08] pt-5 text-center text-sm text-muted">
          {footer}
        </div>
        {isDemoMode && (
          <p className="mt-4 flex items-start justify-center gap-1.5 text-center text-xs leading-relaxed text-muted/90">
            <ShieldIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300" />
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
      className={`flex items-start gap-2.5 rounded-lg px-3.5 py-3 text-sm font-medium ring-1 ${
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
      <p className="text-sm leading-relaxed text-white/70">
        You are signed in as <span className="font-bold text-white">{user.name}</span>
        <span className="block text-muted">{user.email}</span>
      </p>
      <Link
        href={next}
        className="btn-primary block rounded-lg px-5 py-2.5 text-sm font-semibold"
      >
        Continue
      </Link>
      <div className="flex items-center justify-center gap-4 text-sm font-semibold">
        <Link href="/profile" className="text-violet-300 transition hover:text-violet-200">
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
    <div className="panel mx-auto mt-8 max-w-lg rounded-lg p-7 text-center sm:p-8">
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-violet-600 text-white">
        <LockIcon className="h-6 w-6" />
      </span>
      <h2 className="mt-4 text-xl font-bold text-white">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/70">{message}</p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className="btn-primary w-full rounded-lg px-5 py-2.5 text-sm font-semibold sm:w-auto"
        >
          Sign in
        </Link>
        <Link
          href={`/register?next=${encodeURIComponent(next)}`}
          className="btn-secondary w-full rounded-lg px-5 py-2.5 text-sm font-semibold sm:w-auto"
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
