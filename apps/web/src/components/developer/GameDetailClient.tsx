"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  DEVELOPER_CHANGE_EVENT,
  deleteSubmission,
  formatBytes,
  getSubmission,
  statusMeta,
  submitForQa,
  type QaState
} from "@/lib/developer";
import { categories, formatPlays } from "@/lib/games";
import {
  AlertIcon,
  CheckIcon,
  ClockIcon,
  LayersIcon,
  PencilIcon,
  PlayIcon,
  SendIcon,
  ShieldIcon,
  TrashIcon,
  XIcon
} from "@/components/icons";
import PageHeader from "@/components/PageHeader";
import { SignInPrompt } from "@/components/auth/AuthShell";
import { useAuthUser } from "@/components/auth/useAuthUser";
import { CoverArt, Pipeline, StatusChip, formatDate } from "./shared";

const qaStateMeta: Record<QaState, { label: string; className: string }> = {
  passed: { label: "Passed", className: "bg-emerald-400/15 text-emerald-200 ring-emerald-300/40" },
  failed: { label: "Failed", className: "bg-rose-400/15 text-rose-200 ring-rose-300/40" },
  pending: { label: "Pending", className: "bg-white/[0.07] text-muted ring-white/15" },
  na: { label: "N/A", className: "bg-white/[0.07] text-muted ring-white/15" }
};

export default function GameDetailClient({ id }: { id: string }) {
  const router = useRouter();
  const user = useAuthUser();
  const [version, setVersion] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const sync = () => setVersion((v) => v + 1);
    window.addEventListener(DEVELOPER_CHANGE_EVENT, sync);
    return () => window.removeEventListener(DEVELOPER_CHANGE_EVENT, sync);
  }, []);

  if (user === undefined) {
    return <p className="py-10 text-center text-sm text-muted">Loading...</p>;
  }

  if (!user) {
    return (
      <div className="py-6">
        <PageHeader
          title="Submission details"
          subtitle="Sign in to view QA status, checklist and timeline."
          icon={<LayersIcon className="h-7 w-7" />}
          crumbs={[
            { href: "/developer", label: "Developer" },
            { href: "/developer/games", label: "My games" },
            { label: "Details" }
          ]}
          path={`/developer/games/${id}`}
        />
        <SignInPrompt
          title="Sign in to view this submission"
          message="Submission details are private to the developer account that created them."
          next={`/developer/games/${id}`}
        />
      </div>
    );
  }

  // `version` forces a re-read after store changes (submit/delete actions).
  void version;
  const submission = getSubmission(id, user.email, user.id);

  if (!submission) {
    return (
      <div className="py-6">
        <PageHeader
          title="Submission not found"
          subtitle="This submission does not exist on this device, or belongs to another account."
          icon={<AlertIcon className="h-7 w-7" />}
          crumbs={[
            { href: "/developer", label: "Developer" },
            { href: "/developer/games", label: "My games" },
            { label: "Not found" }
          ]}
          path={`/developer/games/${id}`}
        />
        <div className="mt-6 text-center">
          <Link
            href="/developer/games"
            className="btn-gold inline-block rounded-full px-7 py-3.5 font-heading text-sm font-black"
          >
            Back to my games
          </Link>
        </div>
      </div>
    );
  }

  const meta = statusMeta[submission.status];
  const editable =
    !submission.seeded &&
    !submission.catalogueSeed &&
    (submission.status === "draft" || submission.status === "changes_requested");
  const passedCount = submission.qaChecklist.filter((i) => i.state === "passed").length;

  return (
    <div className="py-6">
      <PageHeader
        title={submission.title}
        subtitle={meta.description}
        icon={<LayersIcon className="h-7 w-7" />}
        crumbs={[
          { href: "/developer", label: "Developer" },
          { href: "/developer/games", label: "My games" },
          { label: submission.title }
        ]}
        path={`/developer/games/${submission.id}`}
      >
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <StatusChip status={submission.status} />
          {submission.seeded && <span className="chip text-gold">Demo example - read only</span>}
          {submission.catalogueSeed && (
            <span className="chip text-emerald-200">Published in catalogue - read only</span>
          )}
          <span className="text-[13px] font-semibold text-muted">
            v{submission.version} - Updated {formatDate(submission.updatedAt)}
          </span>
        </div>
        <div className="mt-6 max-w-xl">
          <Pipeline status={submission.status} />
        </div>
        {(submission.status === "changes_requested" || submission.status === "rejected") && (
          <p className="mt-5 flex max-w-2xl items-start gap-2 rounded-2xl bg-amber-400/10 px-4 py-3 text-sm font-semibold text-amber-100 ring-1 ring-amber-300/40">
            <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
            {submission.status === "changes_requested"
              ? "QA requested changes. Check the failed checklist items and timeline notes, update the build, then resubmit."
              : "This submission was rejected. The timeline below explains why; you can start a fresh submission when ready."}
          </p>
        )}
      </PageHeader>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5">
          <section className="glass overflow-hidden rounded-[2rem]" aria-label="Preview">
            <div className="relative aspect-video">
              <CoverArt submission={submission} className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#061633]/45 p-6 text-center backdrop-blur-[1px]">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/35">
                  <PlayIcon className="h-6 w-6 text-white" />
                </span>
                <p className="max-w-sm text-sm font-semibold leading-relaxed text-white">
                  {submission.buildPath
                    ? "Preview build is attached to this submission."
                    : "Playable preview becomes available after QA upload processing."}
                </p>
                <p className="text-xs text-blue-100/75">
                  {submission.zipName
                    ? `${submission.zipName} - entry ${submission.zipIndexPath ?? "index.html"}`
                    : "No ZIP build attached yet."}
                </p>
                {submission.buildPath && (
                  <Link
                    href={`/game/${submission.slug}`}
                    className="btn-gold mt-1 inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-heading text-sm font-black"
                  >
                    <PlayIcon className="h-4 w-4" /> Play live game
                  </Link>
                )}
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-2 p-5 text-center">
              {[
                { label: "Plays (placeholder)", value: formatPlays(submission.stats.plays) },
                { label: "CTR (placeholder)", value: `${submission.stats.ctr.toFixed(1)}%` },
                { label: "Revenue (placeholder)", value: `$${submission.stats.revenue.toFixed(2)}` }
              ].map(({ label, value }) => (
                <div key={label}>
                  <dd className="font-heading text-xl font-black text-white">{value}</dd>
                  <dt className="text-[10px] font-extrabold uppercase tracking-wide text-muted">{label}</dt>
                </div>
              ))}
            </dl>
          </section>

          <section className="glass rounded-[2rem] p-6 sm:p-7" aria-label="Game details">
            <h2 className="heading-3d-sm font-heading text-lg font-black text-white">Game details</h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/85">{submission.description}</p>
            <h3 className="mt-5 text-[11px] font-extrabold uppercase tracking-wide text-muted">How to play</h3>
            <p className="mt-1 text-sm leading-relaxed text-blue-100/85">{submission.howToPlay}</p>
            <dl className="mt-6 grid gap-x-6 gap-y-3.5 text-sm sm:grid-cols-2">
              {[
                ["Slug", submission.slug],
                ["Category", categories.find((c) => c.slug === submission.category)?.name ?? submission.category],
                ["Tags", submission.tags.join(", ") || "None"],
                ["Orientation", submission.orientation],
                [
                  "Platforms",
                  [submission.supportsMobile && "Mobile", submission.supportsDesktop && "Desktop"]
                    .filter(Boolean)
                    .join(" + ") || "None"
                ],
                ["Cover", submission.coverName ?? "Gradient fallback"],
                ["ZIP build", submission.zipName ?? "Not uploaded"],
                ["Build size", formatBytes(submission.zipSizeBytes)],
                ["Files in ZIP", submission.zipFileCount ? String(submission.zipFileCount) : "-"],
                ["Entry file", submission.zipIndexPath ?? "-"],
                ["Created", formatDate(submission.createdAt)],
                ["Submitted", submission.submittedAt ? formatDate(submission.submittedAt) : "Not yet"]
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] font-extrabold uppercase tracking-wide text-muted">{label}</dt>
                  <dd className="mt-0.5 break-words font-semibold capitalize text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className="space-y-5">
          <section className="glass rounded-[2rem] p-6 sm:p-7" aria-label="QA checklist">
            <div className="flex items-center justify-between gap-3">
              <h2 className="heading-3d-sm flex items-center gap-2 font-heading text-lg font-black text-white">
                <ShieldIcon className="h-5 w-5 text-cyan-300" /> QA checklist
              </h2>
              <span className="chip text-cyan-100">
                {passedCount}/{submission.qaChecklist.length} passed
              </span>
            </div>
            <ul className="mt-4 space-y-2">
              {submission.qaChecklist.map((item) => {
                const state = qaStateMeta[item.state];
                return (
                  <li key={item.key} className="glass-soft rounded-2xl px-4 py-3">
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ring-1 ${state.className}`}
                      >
                        {item.state === "passed" ? (
                          <CheckIcon className="h-3 w-3" />
                        ) : item.state === "failed" ? (
                          <XIcon className="h-3 w-3" />
                        ) : (
                          <ClockIcon className="h-3 w-3" />
                        )}
                      </span>
                      <span className="flex-1 text-sm font-semibold leading-snug text-blue-100/90">
                        {item.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ring-1 ${state.className}`}
                      >
                        {state.label}
                      </span>
                    </div>
                    {item.note && <p className="mt-2 pl-8 text-[13px] leading-relaxed text-amber-100/90">{item.note}</p>}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="glass rounded-[2rem] p-6 sm:p-7" aria-label="Timeline">
            <h2 className="heading-3d-sm font-heading text-lg font-black text-white">Timeline</h2>
            <ol className="mt-4 space-y-0">
              {[...submission.timeline].reverse().map((entry, i, arr) => (
                <li key={entry.id} className="relative flex gap-3.5 pb-5 last:pb-0">
                  {i < arr.length - 1 && (
                    <span className="absolute left-[7px] top-5 h-[calc(100%-14px)] w-0.5 rounded bg-white/10" />
                  )}
                  <span
                    className={`relative mt-1 h-4 w-4 shrink-0 rounded-full ring-2 ring-[#0a1f47] ${
                      entry.status ? statusMeta[entry.status].dotClass : "bg-slate-300"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-white">{entry.title}</p>
                    <p className="text-xs font-semibold text-muted">{formatDate(entry.at)}</p>
                    {entry.detail && (
                      <p className="mt-1 text-sm leading-relaxed text-blue-100/80">{entry.detail}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {!submission.seeded && !submission.catalogueSeed && (
            <section className="glass rounded-[2rem] p-6 sm:p-7" aria-label="Actions">
              <h2 className="heading-3d-sm font-heading text-lg font-black text-white">Actions</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {editable && (
                  <Link
                    href={`/developer/submit?draft=${submission.id}`}
                    className="btn-brand flex items-center gap-2 rounded-full px-6 py-3 font-heading text-sm font-black text-white"
                  >
                    <PencilIcon className="h-4 w-4" />
                    {submission.status === "changes_requested" ? "Edit & resubmit" : "Edit draft"}
                  </Link>
                )}
                {submission.status === "draft" && (
                  <button
                    type="button"
                    disabled={!submission.zipName}
                    title={submission.zipName ? undefined : "Attach a ZIP build first (Edit draft)"}
                    onClick={() => submitForQa(submission.id)}
                    className="btn-gold flex items-center gap-2 rounded-full px-6 py-3 font-heading text-sm font-black disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <SendIcon className="h-4 w-4" /> Submit for QA
                  </button>
                )}
                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="flex items-center gap-2 rounded-full bg-white/[0.06] px-6 py-3 font-heading text-sm font-extrabold text-rose-200 ring-1 ring-rose-300/30 transition hover:bg-rose-500/15"
                  >
                    <TrashIcon className="h-4 w-4" />
                    {submission.status === "draft" ? "Delete draft" : "Withdraw submission"}
                  </button>
                ) : (
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-rose-200">Delete this submission?</span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteSubmission(submission.id);
                        router.push("/developer/games");
                      }}
                      className="rounded-full bg-rose-500 px-5 py-2.5 font-heading text-sm font-black text-white transition hover:bg-rose-400"
                    >
                      Yes, delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="rounded-full bg-white/[0.07] px-5 py-2.5 font-heading text-sm font-extrabold text-white ring-1 ring-white/15"
                    >
                      Keep it
                    </button>
                  </span>
                )}
              </div>
              {submission.status === "draft" && !submission.zipName && (
                <p className="mt-3 text-[13px] text-muted">
                  Attach a ZIP build via Edit draft before submitting for QA.
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
