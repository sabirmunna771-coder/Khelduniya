"use client";

import Link from "next/link";
import { isDemoMode } from "@/lib/auth";
import {
  ArchiveIcon,
  ChartIcon,
  CheckIcon,
  CodeIcon,
  ImageIcon,
  LayersIcon,
  PlayIcon,
  SendIcon,
  ShieldIcon,
  TrophyIcon,
  UploadIcon
} from "@/components/icons";
import PageHeader from "@/components/PageHeader";
import { useAuthUser } from "@/components/auth/useAuthUser";

const steps = [
  {
    icon: UploadIcon,
    title: "1. Submit",
    text: "Upload your HTML5 build as a ZIP with index.html at the root, plus cover art and game details.",
    gradient: "from-violet2 to-fuchsia-600"
  },
  {
    icon: ShieldIcon,
    title: "2. QA review",
    text: "We play-test on mobile and desktop against a published checklist: loading, controls, size, content and no external ads or links.",
    gradient: "from-cyan2 to-blue-600"
  },
  {
    icon: ChartIcon,
    title: "3. Test launch",
    text: "Your game goes live to a small player group first. We measure plays, click-through rate and session length together.",
    gradient: "from-fuchsia-600 to-pink-500"
  },
  {
    icon: TrophyIcon,
    title: "4. Full launch",
    text: "Games that players love roll out to everyone, get category placement and become eligible for revenue share when ads launch.",
    gradient: "from-amber-400 to-orange-500"
  }
];

const requirements = [
  { icon: ArchiveIcon, text: "ZIP archive with index.html at the root (or inside one top folder)" },
  { icon: LayersIcon, text: "50 MB maximum size, 20 MB target for fast mobile loading" },
  { icon: ImageIcon, text: "Cover art that stays readable at small thumbnail size" },
  { icon: ShieldIcon, text: "No external ads, links or trackers inside the game" },
  { icon: CheckIcon, text: "Family-friendly content, PEGI 12 or below" },
  { icon: PlayIcon, text: "Works with touch on mobile and mouse/keyboard on desktop" }
];

export default function DeveloperHomeClient() {
  const user = useAuthUser();

  return (
    <div className="py-6">
      <PageHeader
        title="Developer portal"
        subtitle="Publish your HTML5 game on KhelDuniya, reach players on phone and desktop, and grow from test launch to full launch."
        icon={<CodeIcon className="h-7 w-7" />}
        crumbs={[{ label: "Developer" }]}
        path="/developer"
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/developer/submit"
            className="btn-gold flex items-center gap-2 rounded-full px-7 py-3.5 font-heading text-sm font-black"
          >
            <SendIcon className="h-4 w-4" /> Submit a game
          </Link>
          <Link
            href="/developer/games"
            className="flex items-center gap-2 rounded-full bg-white/[0.07] px-7 py-3.5 font-heading text-sm font-extrabold text-white ring-1 ring-white/15 transition hover:bg-white/[0.12]"
          >
            <LayersIcon className="h-4 w-4" /> My games
          </Link>
        </div>
        {user === null && (
          <p className="mt-4 text-sm text-blue-100/85">
            You will need a free account to submit.{" "}
            <Link href="/login?next=%2Fdeveloper" className="font-extrabold text-cyan-300 hover:text-cyan-200">
              Sign in
            </Link>{" "}
            or{" "}
            <Link href="/register?next=%2Fdeveloper" className="font-extrabold text-cyan-300 hover:text-cyan-200">
              create an account
            </Link>
            .
          </p>
        )}
        {user && (
          <p className="mt-4 text-sm text-blue-100/85">
            Signed in as <span className="font-extrabold text-white">{user.name}</span>. Your
            submissions and their QA status live under{" "}
            <Link href="/developer/games" className="font-extrabold text-cyan-300 hover:text-cyan-200">
              My games
            </Link>
            .
          </p>
        )}
      </PageHeader>

      <section className="mt-8" aria-label="How publishing works">
        <h2 className="heading-3d-sm font-heading text-2xl font-black text-white">How publishing works</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ icon: Icon, title, text, gradient }) => (
            <article key={title} className="glass animate-rise rounded-[1.8rem] p-6">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg ring-1 ring-white/25`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-3.5 font-heading text-lg font-extrabold text-white">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-blue-100/80">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className="glass rounded-[2rem] p-6 sm:p-8" aria-label="Submission requirements">
          <h2 className="heading-3d-sm font-heading text-xl font-black text-white">Submission requirements</h2>
          <ul className="mt-4 space-y-3">
            {requirements.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm leading-relaxed text-blue-100/85">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-300/30">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted">
            The submit form checks your ZIP in the browser before upload, so most problems are
            caught before QA ever sees the build.
          </p>
        </section>

        <section
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-700/40 via-white/[0.05] to-cyan-500/20 p-6 shadow-[0_24px_60px_rgba(2,8,26,0.5)] ring-1 ring-white/10 backdrop-blur sm:p-8"
          aria-label="Revenue share proposal"
        >
          <div className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-gold/20 blur-3xl" />
          <span className="chip relative text-gold">Proposal - not final</span>
          <h2 className="heading-3d-sm relative mt-3 font-heading text-xl font-black text-white">
            Revenue share (proposed)
          </h2>
          <p className="relative mt-2 text-sm leading-relaxed text-blue-100/85">
            When advertising launches, our proposed split is{" "}
            <strong className="text-white">70% to the developer / 30% to KhelDuniya</strong> of
            net ad revenue from your game, with payouts from a{" "}
            <strong className="text-white">$50 minimum threshold</strong>.
          </p>
          <p className="relative mt-3 text-sm leading-relaxed text-blue-100/75">
            This is a proposal for discussion, not a final offer or contract. Final terms,
            ad formats and payout methods will be published before any game earns revenue, and
            test-launch games will be first in line.
          </p>
          <div className="relative mt-5 flex flex-wrap gap-3">
            <Link
              href="/developer/submit"
              className="btn-gold rounded-full px-6 py-3 font-heading text-sm font-black"
            >
              Start a submission
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-white/[0.07] px-6 py-3 font-heading text-sm font-extrabold text-white ring-1 ring-white/15 transition hover:bg-white/[0.12]"
            >
              Talk to us
            </Link>
          </div>
        </section>
      </div>

      {isDemoMode && (
        <p className="mt-6 text-center text-xs text-muted">
          Demo mode: submissions are stored on this device until the developer API launches.
          Seeded demo examples in My games show each pipeline stage.
        </p>
      )}
    </div>
  );
}
