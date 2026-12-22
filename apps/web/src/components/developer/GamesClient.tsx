"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatBytes, statusMeta, type SubmissionStatus } from "@/lib/developer";
import { categories, formatPlays } from "@/lib/games";
import { ChartIcon, CodeIcon, LayersIcon, SendIcon } from "@/components/icons";
import PageHeader from "@/components/PageHeader";
import { SignInPrompt } from "@/components/auth/AuthShell";
import { useAuthUser } from "@/components/auth/useAuthUser";
import { CoverArt, Pipeline, StatusChip, formatDate, useSubmissions } from "./shared";

const filters: { key: SubmissionStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "draft", label: "Drafts" },
  { key: "in_qa", label: "In QA" },
  { key: "changes_requested", label: "Changes requested" },
  { key: "test_launch", label: "Test launch" },
  { key: "published", label: "Published" },
  { key: "rejected", label: "Rejected" }
];

export default function GamesClient() {
  const user = useAuthUser();
  const submissions = useSubmissions(user?.email, user?.id);
  const [filter, setFilter] = useState<SubmissionStatus | "all">("all");

  const visible = useMemo(
    () =>
      (submissions ?? []).filter((s) => filter === "all" || s.status === filter),
    [submissions, filter]
  );
  const mine = (submissions ?? []).filter((s) => !s.seeded);

  if (user === undefined) {
    return <p className="py-10 text-center text-sm text-muted">Loading...</p>;
  }

  if (!user) {
    return (
      <div className="py-6">
        <PageHeader
          title="My games"
          subtitle="Track every submission from draft to QA, test launch and full launch."
          icon={<LayersIcon className="h-7 w-7" />}
          crumbs={[{ href: "/developer", label: "Developer" }, { label: "My games" }]}
          path="/developer/games"
        />
        <SignInPrompt
          title="Sign in to see your games"
          message="Your submissions, QA checklists and test-launch stats are tied to your developer account."
          next="/developer/games"
        />
      </div>
    );
  }

  return (
    <div className="py-6">
      <PageHeader
        title="My games"
        subtitle="Every submission, its pipeline stage and placeholder performance stats in one place."
        icon={<LayersIcon className="h-7 w-7" />}
        crumbs={[{ href: "/developer", label: "Developer" }, { label: "My games" }]}
        path="/developer/games"
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/developer/submit"
            className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-heading text-sm font-black"
          >
            <SendIcon className="h-4 w-4" /> New submission
          </Link>
          {user.username && (
            <Link
              href={`/developer/${user.username}`}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-7 py-3.5 font-heading text-sm font-extrabold text-white ring-1 ring-white/15 transition hover:bg-white/[0.12]"
            >
              <CodeIcon className="h-4 w-4" /> View public profile
            </Link>
          )}
        </div>
      </PageHeader>

      {submissions !== null && mine.length === 0 && (
        <section className="glass animate-rise mt-6 rounded-[2rem] p-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-gradient-to-br from-violet2 to-cyan2 text-white shadow-lg ring-1 ring-white/25">
            <CodeIcon className="h-7 w-7" />
          </span>
          <h2 className="heading-3d-sm mt-4 font-heading text-xl font-black text-white">No submissions yet</h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-blue-100/80">
            Submit your first HTML5 game and it will appear here with its QA status, from draft
            through QA and test launch to published.
          </p>
          <Link
            href="/developer/submit"
            className="btn-gold mt-5 inline-block rounded-full px-7 py-3.5 font-heading text-sm font-black"
          >
            Submit your first game
          </Link>
        </section>
      )}

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter by status">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={filter === key}
            onClick={() => setFilter(key)}
            className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-extrabold ring-1 transition ${
              filter === key
                ? "bg-gradient-to-r from-violet2 to-cyan2 text-white shadow-[0_8px_22px_rgba(109,40,217,0.45)] ring-white/25"
                : "bg-white/[0.05] text-muted ring-white/10 hover:bg-white/[0.1] hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {submissions === null ? (
        <p className="mt-8 text-sm text-muted">Loading submissions...</p>
      ) : visible.length === 0 ? (
        <div className="glass mt-6 rounded-[2rem] p-10 text-center">
          <p className="font-heading text-lg font-extrabold text-white">
            No {filter === "all" ? "" : `${statusMeta[filter as SubmissionStatus].label.toLowerCase()} `}games
          </p>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted">
            Nothing in this stage right now. Start a new submission or pick another filter.
          </p>
          <Link
            href="/developer/submit"
            className="btn-gold mt-5 inline-block rounded-full px-7 py-3.5 font-heading text-sm font-black"
          >
            New submission
          </Link>
        </div>
      ) : (
        <ul className="mt-5 grid gap-4 lg:grid-cols-2">
          {visible.map((s) => (
            <li key={s.id}>
              <Link
                href={`/developer/games/${s.id}`}
                className="glass group block rounded-[1.8rem] p-5 transition hover:-translate-y-0.5 hover:ring-cyan-300/40"
              >
                <div className="flex gap-4">
                  <span className="block h-20 w-24 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/20">
                    <CoverArt submission={s} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="min-w-0 truncate font-heading text-lg font-black text-white group-hover:text-cyan-200">
                        {s.title}
                      </h3>
                      {s.seeded && <span className="chip text-gold">Demo example</span>}
                      {s.catalogueSeed && <span className="chip text-emerald-200">Live in catalogue</span>}
                    </div>
                    <p className="mt-0.5 truncate text-[13px] text-muted">
                      {categories.find((c) => c.slug === s.category)?.name ?? s.category} - v{s.version} -{" "}
                      {s.zipName ? `${s.zipName} (${formatBytes(s.zipSizeBytes)})` : "No ZIP yet"}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <StatusChip status={s.status} />
                      <span className="text-xs font-semibold text-muted">
                        Updated {formatDate(s.updatedAt)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-1">
                  <Pipeline status={s.status} compact />
                </div>
                <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-4 text-center">
                  {[
                    { label: "Plays", value: formatPlays(s.stats.plays) },
                    { label: "CTR", value: `${s.stats.ctr.toFixed(1)}%` },
                    { label: "Revenue", value: `$${s.stats.revenue.toFixed(2)}` }
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <dd className="font-heading text-base font-black text-white">{value}</dd>
                      <dt className="text-[10px] font-extrabold uppercase tracking-wide text-muted">{label}</dt>
                    </div>
                  ))}
                </dl>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-6 flex items-start justify-center gap-1.5 text-center text-xs leading-relaxed text-muted">
        <ChartIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
        Plays, CTR and revenue are demo placeholders until test-launch analytics and ads go live.
      </p>
    </div>
  );
}
