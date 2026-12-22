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
  UserIcon
} from "@/components/icons";
import PageHeader from "@/components/PageHeader";
import { useAuthUser } from "@/components/auth/useAuthUser";

const steps = [
  {
    icon: UserIcon,
    title: "1. Register / log in",
    text: "Create a free KhelDuniya account, or sign in if you already have one. Developer access is included - there is no separate application.",
    gradient: "from-violet2 to-fuchsia-600"
  },
  {
    icon: SendIcon,
    title: "2. Developer, then Submit Game",
    text: "Open the Developer portal and choose Submit a game (or New submission under My games) to start your submission.",
    gradient: "from-fuchsia-600 to-pink-500"
  },
  {
    icon: ImageIcon,
    title: "3. Game details and cover",
    text: "Add the title, category, tags, description, how-to-play instructions and orientation, plus cover art that stays readable at small thumbnail size.",
    gradient: "from-cyan2 to-blue-600"
  },
  {
    icon: ArchiveIcon,
    title: "4. Upload your game ZIP",
    text: "Upload your finished web build as a ZIP with index.html inside it, 50 MB maximum (20 MB target for fast mobile loading). The form checks the ZIP in your browser before you submit.",
    gradient: "from-blue-600 to-violet2"
  },
  {
    icon: ShieldIcon,
    title: "5. QA review",
    text: "We play-test on mobile and desktop against a published checklist: loading, controls, size, content and no external ads or links.",
    gradient: "from-cyan2 to-teal-500"
  },
  {
    icon: ChartIcon,
    title: "6. Test launch",
    text: "Your game goes live to a small player group first. We measure plays, click-through rate and session length together.",
    gradient: "from-amber-400 to-orange-500"
  },
  {
    icon: TrophyIcon,
    title: "7. Published + revenue",
    text: "Games that players love are published for everyone with category placement, and become eligible for revenue share when ads launch.",
    gradient: "from-emerald-500 to-teal-500"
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
        <h2 className="heading-3d-sm font-heading text-2xl font-black text-white">How publishing works, step by step</h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-blue-100/80">
          From account to published game in seven steps. You build the game; KhelDuniya hosts it,
          reviews it and puts it in front of players.
        </p>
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

      <section
        className="glass relative mt-6 overflow-hidden rounded-[2rem] p-6 ring-1 ring-white/10 sm:p-8"
        aria-label="Game ZIP structure"
      >
        <div className="aurora -right-16 -top-20 h-48 w-48 bg-cyan-500/30" aria-hidden="true" />
        <div className="relative grid gap-7 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="chip text-cyan-200">
              <ArchiveIcon className="h-3.5 w-3.5" /> Upload format
            </span>
            <h2 className="heading-3d-sm mt-3 font-heading text-2xl font-black text-white">
              Game ZIP structure
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/85">
              Build your game outside KhelDuniya, in whatever tool you like - Unity (WebGL),
              Godot, Construct, GameMaker or plain HTML5/JavaScript - then export a{" "}
              <strong className="text-white">web build</strong>, zip it, and upload the ZIP here.
              The portal does not build or compile games for you; it hosts the finished web build
              you upload.
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-blue-100/85">
              {[
                "index.html is the required entry point - at the ZIP root, or inside one top folder.",
                "Keep every file the game needs inside the ZIP: scripts, styles, images and sounds.",
                "Use relative paths (assets/hero.png), not absolute or external URLs, so the game loads from our hosting.",
                "50 MB maximum ZIP size; 20 MB or under loads fastest on mobile."
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/40">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-[1.6rem] bg-[#04102a]/90 p-5 shadow-[0_24px_50px_rgba(2,8,26,0.55),inset_0_1px_0_rgba(255,255,255,0.15)] ring-1 ring-white/15 sm:p-6">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 text-[11px] font-extrabold uppercase tracking-wider text-muted">
                Example upload
              </span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-[13px] leading-7 text-blue-100">
{`my-game.zip
|-- `}<span className="font-bold text-gold">index.html</span>{`      <- entry point (required)
|-- style.css
|-- game.js
|-- assets/
|   |-- images/
|   |-- sounds/
|-- favicon.png`}
            </pre>
            <p className="mt-4 border-t border-white/[0.08] pt-3.5 text-xs leading-relaxed text-muted">
              Unity, Godot and Construct web exports already produce this shape - zip the export
              folder as it is, making sure its index.html is included.
            </p>
          </div>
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
