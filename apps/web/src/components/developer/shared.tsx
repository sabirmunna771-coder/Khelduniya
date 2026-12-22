"use client";

import { useEffect, useState } from "react";
import {
  DEVELOPER_CHANGE_EVENT,
  listSubmissions,
  pipelineIndex,
  pipelineSteps,
  statusMeta,
  type GameSubmission,
  type SubmissionStatus
} from "@/lib/developer";
import { CheckIcon, PlayIcon } from "@/components/icons";

/** Submissions for the signed-in developer, refreshed on store changes. */
export function useSubmissions(ownerEmail?: string, ownerId?: string): GameSubmission[] | null {
  const [list, setList] = useState<GameSubmission[] | null>(null);
  useEffect(() => {
    const sync = () => setList(listSubmissions(ownerEmail, ownerId));
    sync();
    window.addEventListener(DEVELOPER_CHANGE_EVENT, sync);
    return () => window.removeEventListener(DEVELOPER_CHANGE_EVENT, sync);
  }, [ownerEmail, ownerId]);
  return list;
}

export function StatusChip({ status }: { status: SubmissionStatus }) {
  const meta = statusMeta[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide ring-1 ${meta.chipClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  );
}

/** Draft -> QA -> Test launch -> Published progress visual. */
export function Pipeline({ status, compact = false }: { status: SubmissionStatus; compact?: boolean }) {
  const current = pipelineIndex(status);
  const blocked = status === "changes_requested" || status === "rejected";
  return (
    <ol className="flex items-center" aria-label={`Pipeline stage: ${statusMeta[status].label}`}>
      {pipelineSteps.map((step, i) => {
        const done = i < current || status === "published";
        const active = i === current && status !== "published";
        return (
          <li key={step.status} className={`flex items-center ${i > 0 ? "flex-1" : ""}`}>
            {i > 0 && (
              <span
                className={`mx-1.5 h-1 flex-1 rounded-full sm:mx-2 ${
                  i <= current
                    ? blocked && i === current
                      ? "bg-amber-400/70"
                      : "bg-gradient-to-r from-violet2 to-cyan2"
                    : "bg-white/10"
                }`}
              />
            )}
            <span className="flex flex-col items-center gap-1">
              <span
                className={`flex items-center justify-center rounded-full font-heading font-black ring-1 ${
                  compact ? "h-6 w-6 text-[10px]" : "h-9 w-9 text-xs"
                } ${
                  done
                    ? "bg-gradient-to-br from-violet2 to-cyan2 text-white ring-white/30"
                    : active
                      ? blocked
                        ? "bg-amber-400/20 text-amber-200 ring-amber-300/60"
                        : "bg-cyan-400/20 text-cyan-100 ring-cyan-300/60 shadow-[0_0_18px_rgba(6,182,212,0.45)]"
                      : "bg-white/[0.06] text-muted ring-white/15"
                }`}
              >
                {done ? <CheckIcon className={compact ? "h-3 w-3" : "h-4 w-4"} /> : i + 1}
              </span>
              {!compact && (
                <span
                  className={`whitespace-nowrap text-[11px] font-extrabold ${
                    active || done ? "text-white" : "text-muted"
                  }`}
                >
                  {step.label}
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function CoverArt({
  submission,
  className = "h-full w-full"
}: {
  submission: Pick<GameSubmission, "title" | "coverGradient">;
  className?: string;
}) {
  return (
    <span
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${submission.coverGradient[0]}, ${submission.coverGradient[1]})`
      }}
      aria-hidden="true"
    >
      <span className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/20 blur-xl" />
      <span className="absolute -bottom-10 -left-4 h-24 w-24 rounded-full bg-black/25 blur-xl" />
      <PlayIcon className="relative h-9 w-9 text-white/90 drop-shadow-lg" />
    </span>
  );
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}
