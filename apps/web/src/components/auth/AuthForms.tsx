"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  AuthError,
  isDemoMode,
  isValidEmail,
  login,
  loginAsTestDeveloper,
  register,
  requestPasswordReset
} from "@/lib/auth";
import { testDevelopers } from "@/lib/developers";
import { AlertIcon, MailIcon, UserIcon } from "@/components/icons";
import {
  AlreadySignedIn,
  AuthShell,
  FormAlert,
  PasswordField,
  fieldErrorClass,
  inputClass,
  labelClass
} from "./AuthShell";
import { safeNext, useAuthUser } from "./useAuthUser";

function errorMessage(err: unknown): string {
  return err instanceof AuthError || err instanceof Error
    ? err.message
    : "Something went wrong. Please try again.";
}

function EmailField({
  value,
  onChange,
  error
}: {
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor="email" className={labelClass}>
        Email address
      </label>
      <div className="relative">
        <MailIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input
          id="email"
          type="email"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(error)}
          className={`${inputClass} pl-11`}
        />
      </div>
      {error && (
        <p className={fieldErrorClass}>
          <AlertIcon className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

const submitClass =
  "btn-gold w-full rounded-full px-6 py-4 font-heading text-[15px] font-black disabled:cursor-not-allowed disabled:opacity-60";

/**
 * Demo-mode quick sign-in for the three seeded test developers.
 * Only rendered while the demo adapter is active (no API configured).
 */
function TestAccounts({ next }: { next: string }) {
  const router = useRouter();
  const [busyUsername, setBusyUsername] = useState("");
  const [error, setError] = useState("");

  async function signIn(username: string) {
    setBusyUsername(username);
    setError("");
    try {
      await loginAsTestDeveloper(username);
      router.push(next);
    } catch (err) {
      setError(errorMessage(err));
      setBusyUsername("");
    }
  }

  return (
    <section
      aria-label="Test accounts"
      className="mt-6 rounded-3xl bg-white/[0.04] p-4 ring-1 ring-dashed ring-cyan-300/40"
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-heading text-sm font-black text-white">Test accounts</h2>
        <span className="chip text-cyan-200">Demo mode only</span>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-muted">
        One-tap sign-in as a seeded test developer. Password for all three:{" "}
        <span className="font-extrabold text-blue-100">Test1234</span>
      </p>
      {error && (
        <div className="mt-3">
          <FormAlert kind="error" message={error} />
        </div>
      )}
      <ul className="mt-3 space-y-2">
        {testDevelopers.map((dev) => (
          <li key={dev.id}>
            <button
              type="button"
              disabled={Boolean(busyUsername)}
              onClick={() => signIn(dev.username)}
              className="flex w-full items-center gap-3 rounded-2xl bg-white/[0.05] px-3.5 py-3 text-left ring-1 ring-white/10 transition hover:bg-white/[0.1] hover:ring-cyan-300/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-heading text-base font-black text-white shadow-lg ring-1 ring-white/30"
                style={{ background: `linear-gradient(135deg, ${dev.gradient[0]}, ${dev.gradient[1]})` }}
                aria-hidden="true"
              >
                {dev.name.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-extrabold text-white">
                  {dev.name}{" "}
                  <span className="font-semibold text-muted">@{dev.username}</span>
                </span>
                <span className="block truncate text-xs text-muted">{dev.email}</span>
              </span>
              <span className="shrink-0 text-xs font-extrabold text-cyan-300">
                {busyUsername === dev.username ? "Signing in..." : "Sign in"}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LoginClient() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const user = useAuthUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter your password.";
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) return;
    setBusy(true);
    try {
      await login({ email, password });
      router.push(next);
    } catch (err) {
      setFormError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to keep your favorites, ratings and developer games in one place."
      footer={
        <>
          New to KhelDuniya?{" "}
          <Link
            href={`/register?next=${encodeURIComponent(next)}`}
            className="font-extrabold text-cyan-300 transition hover:text-cyan-200"
          >
            Create an account
          </Link>
        </>
      }
    >
      {user ? (
        <AlreadySignedIn user={user} next={next} />
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {formError && <FormAlert kind="error" message={formError} />}
          <EmailField value={email} onChange={setEmail} error={errors.email} />
          <PasswordField
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            error={errors.password}
            autoComplete="current-password"
          />
          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-[13px] font-bold text-muted transition hover:text-cyan-300"
            >
              Forgot password?
            </Link>
          </div>
          <button type="submit" disabled={busy} className={submitClass}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
      )}
      {!user && isDemoMode && <TestAccounts next={next} />}
    </AuthShell>
  );
}

export function RegisterClient() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const user = useAuthUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = "Enter your name (at least 2 characters).";
    if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address.";
    if (password.length < 8) nextErrors.password = "Password must be at least 8 characters.";
    if (confirm !== password) nextErrors.confirm = "Passwords do not match.";
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) return;
    setBusy(true);
    try {
      await register({ name, email, password });
      router.push(next);
    } catch (err) {
      setFormError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="One free account for favorites, ratings and publishing your own games as a developer."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="font-extrabold text-cyan-300 transition hover:text-cyan-200"
          >
            Sign in
          </Link>
        </>
      }
    >
      {user ? (
        <AlreadySignedIn user={user} next={next} />
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {formError && <FormAlert kind="error" message={formError} />}
          <div>
            <label htmlFor="name" className={labelClass}>
              Display name
            </label>
            <div className="relative">
              <UserIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                placeholder="Your name or studio name"
                aria-invalid={Boolean(errors.name)}
                className={`${inputClass} pl-11`}
              />
            </div>
            {errors.name && (
              <p className={fieldErrorClass}>
                <AlertIcon className="h-3.5 w-3.5" /> {errors.name}
              </p>
            )}
          </div>
          <EmailField value={email} onChange={setEmail} error={errors.email} />
          <PasswordField
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            error={errors.password}
            autoComplete="new-password"
            placeholder="At least 8 characters"
          />
          <PasswordField
            id="confirm-password"
            label="Confirm password"
            value={confirm}
            onChange={setConfirm}
            error={errors.confirm}
            autoComplete="new-password"
            placeholder="Repeat your password"
          />
          <button type="submit" disabled={busy} className={submitClass}>
            {busy ? "Creating account..." : "Create account"}
          </button>
          <p className="text-center text-xs leading-relaxed text-muted">
            By creating an account you agree to our{" "}
            <Link href="/terms" className="font-bold text-cyan-300 hover:text-cyan-200">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-bold text-cyan-300 hover:text-cyan-200">
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      )}
    </AuthShell>
  );
}

export function ForgotPasswordClient() {
  const user = useAuthUser();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    setSuccess("");
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      setSuccess(await requestPasswordReset(email));
    } catch (err) {
      setFormError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Reset password"
      subtitle="Enter the email on your account and we will send a password reset link."
      footer={
        <>
          Remembered it?{" "}
          <Link href="/login" className="font-extrabold text-cyan-300 transition hover:text-cyan-200">
            Back to sign in
          </Link>
        </>
      }
    >
      {user ? (
        <AlreadySignedIn user={user} next="/profile" />
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {formError && <FormAlert kind="error" message={formError} />}
          {success && <FormAlert kind="success" message={success} />}
          <EmailField value={email} onChange={setEmail} error={error} />
          <button type="submit" disabled={busy} className={submitClass}>
            {busy ? "Sending..." : "Send reset link"}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
