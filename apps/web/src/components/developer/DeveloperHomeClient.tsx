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
    color: "bg-violet-600"
  },
  {
    icon: SendIcon,
    title: "2. Developer, then Submit Game",
    text: "Open the Developer portal and choose Submit a game (or New submission under My games) to start your submission.",
    color: "bg-fuchsia-600"
  },
  {
    icon: ImageIcon,
    title: "3. Game details, cover and preview video",
    text: "Add the title, category, tags, description, how-to-play instructions and orientation, plus cover art readable at thumbnail size and a 5-20 second preview (ad) video of real gameplay. The video plays muted when a player hovers your game tile, so they instantly see how the game plays.",
    color: "bg-violet-600"
  },
  {
    icon: ArchiveIcon,
    title: "4. Upload your game ZIP",
    text: "Upload your finished web build as a ZIP with index.html inside it, 50 MB maximum (20 MB target for fast mobile loading). The form checks the ZIP in your browser before you submit.",
    color: "bg-blue-600"
  },
  {
    icon: ShieldIcon,
    title: "5. QA review",
    text: "We play-test on mobile and desktop against a published checklist: loading, controls, size, content and no external ads or links.",
    color: "bg-violet-600"
  },
  {
    icon: ChartIcon,
    title: "6. Test launch",
    text: "Your game goes live to a small player group first. We measure plays, click-through rate and session length together.",
    color: "bg-amber-500"
  },
  {
    icon: TrophyIcon,
    title: "7. Published + revenue",
    text: "Games that players love are published for everyone with category placement, and become eligible for revenue share when ads launch.",
    color: "bg-emerald-500"
  }
];

const requirements = [
  { icon: ArchiveIcon, text: "ZIP archive with index.html at the root (or inside one top folder)" },
  { icon: PlayIcon, text: "Preview (ad) video: MP4/WebM, 5-20 seconds, landscape 16:9, max 20 MB - plays on tile hover" },
  { icon: LayersIcon, text: "50 MB maximum size, 20 MB target for fast mobile loading" },
  { icon: ImageIcon, text: "Cover art that stays readable at small thumbnail size" },
  { icon: ShieldIcon, text: "No external ads, links or trackers inside the game" },
  { icon: CheckIcon, text: "Family-friendly content, PEGI 12 or below" },
  { icon: PlayIcon, text: "Works with touch on mobile and mouse/keyboard on desktop" }
];

export default function DeveloperHomeClient() {
  const user = useAuthUser();

  return (
    <div className="py-4">
      <PageHeader
        title="Developer portal"
        subtitle="Publish your HTML5 game on KhelDuniya, reach players on phone and desktop, and grow from test launch to full launch."
        icon={<CodeIcon className="h-6 w-6" />}
        crumbs={[{ label: "Developer" }]}
        path="/developer"
      >
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href="/developer/submit"
            className="btn-primary flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
          >
            <SendIcon className="h-4 w-4" /> Submit a game
          </Link>
          <Link
            href="/developer/games"
            className="btn-secondary flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
          >
            <LayersIcon className="h-4 w-4" /> My games
          </Link>
        </div>
        {user === null && (
          <p className="mt-4 text-sm text-white/70">
            You will need a free account to submit.{" "}
            <Link href="/login?next=%2Fdeveloper" className="font-semibold text-violet-300 hover:text-violet-200">
              Sign in
            </Link>{" "}
            or{" "}
            <Link href="/register?next=%2Fdeveloper" className="font-semibold text-violet-300 hover:text-violet-200">
              create an account
            </Link>
            .
          </p>
        )}
        {user && (
          <p className="mt-4 text-sm text-white/70">
            Signed in as <span className="font-bold text-white">{user.name}</span>. Your
            submissions and their QA status live under{" "}
            <Link href="/developer/games" className="font-semibold text-violet-300 hover:text-violet-200">
              My games
            </Link>
            .
          </p>
        )}
      </PageHeader>

      <section className="mt-7" aria-label="How publishing works">
        <h2 className="text-base font-bold text-white">How publishing works, step by step</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/60">
          From account to published game in seven steps. You build the game; KhelDuniya hosts it,
          reviews it and puts it in front of players.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ icon: Icon, title, text, color }) => (
            <article key={title} className="panel rounded-lg p-5">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${color} text-white`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-[15px] font-bold text-white">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/60">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="panel mt-4 rounded-lg p-5 sm:p-6"
        aria-label="Game ZIP structure"
      >
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="chip !bg-white/[0.07] text-violet-300">
              <ArchiveIcon className="h-3.5 w-3.5" /> Upload format
            </span>
            <h2 className="mt-3 text-lg font-bold text-white">
              Game ZIP structure
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Build your game outside KhelDuniya, in whatever tool you like - Unity (WebGL),
              Godot, Construct, GameMaker or plain HTML5/JavaScript - then export a{" "}
              <strong className="text-white">web build</strong>, zip it, and upload the ZIP here.
              The portal does not build or compile games for you; it hosts the finished web build
              you upload.
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/70">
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
          <div className="overflow-hidden rounded-lg bg-[#111116] p-5 ring-1 ring-white/[0.08]">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                Example upload
              </span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-[13px] leading-7 text-white/80">
{`my-game.zip
|-- `}<span className="font-bold text-amber-400">index.html</span>{`      <- entry point (required)
|-- style.css
|-- game.js
|-- assets/
|   |-- images/
|   |-- sounds/
|-- favicon.png`}
            </pre>
            <p className="mt-4 border-t border-white/[0.08] pt-3.5 text-xs leading-relaxed text-white/50">
              Unity, Godot and Construct web exports already produce this shape - zip the export
              folder as it is, making sure its index.html is included.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="panel rounded-lg p-5 sm:p-6" aria-label="Submission requirements">
          <h2 className="text-base font-bold text-white">Submission requirements</h2>
          <ul className="mt-4 space-y-3">
            {requirements.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm leading-relaxed text-white/70">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-white/70">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-white/55">
            The submit form checks your ZIP in the browser before upload, so most problems are
            caught before QA ever sees the build.
          </p>
        </section>

        <section
          className="panel rounded-lg p-5 sm:p-6"
          aria-label="Revenue share proposal"
        >
          <span className="chip !bg-white/[0.07] text-amber-300">Proposal - not final</span>
          <h2 className="mt-3 text-base font-bold text-white">
            Revenue share (proposed)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/65">
            When advertising launches, our proposed split is{" "}
            <strong className="text-white">70% to the developer / 30% to KhelDuniya</strong> of
            net ad revenue from your game, with payouts from a{" "}
            <strong className="text-white">$50 minimum threshold</strong>.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/65">
            This is a proposal for discussion, not a final offer or contract. Final terms,
            ad formats and payout methods will be published before any game earns revenue, and
            test-launch games will be first in line.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/developer/submit"
              className="btn-primary rounded-lg px-5 py-2.5 text-sm font-semibold"
            >
              Start a submission
            </Link>
            <Link
              href="/contact"
              className="btn-secondary rounded-lg px-5 py-2.5 text-sm font-semibold"
            >
              Talk to us
            </Link>
          </div>
        </section>
      </div>

      {isDemoMode && (
        <p className="mt-6 text-center text-xs text-white/45">
          Demo mode: submissions are stored on this device until the developer API launches.
          Seeded demo examples in My games show each pipeline stage.
        </p>
      )}
    </div>
  );
}
