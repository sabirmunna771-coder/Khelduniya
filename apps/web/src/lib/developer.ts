/**
 * Developer portal store (Milestone 2).
 *
 * Submissions live in localStorage until the Laravel API launches; the shape
 * mirrors the API contract (GameSubmissionResource) so swapping the adapter
 * later is a fetch call, not a redesign. Three seeded demo submissions are
 * merged into every list so the pipeline states are visible immediately —
 * they are labelled as demo examples in the UI and cannot be edited/deleted.
 *
 * The three seeded test developers (lib/developers.ts) additionally own
 * seeded "published" records for their live catalogue games, keyed by
 * ownerId, so My Games shows each of them exactly their own two games.
 */

import { gamesByDeveloper } from "./games";
import { getDeveloperByEmail, getDeveloperById, testDevelopers } from "./developers";

export type SubmissionStatus =
  | "draft"
  | "in_qa"
  | "changes_requested"
  | "test_launch"
  | "published"
  | "rejected";

export type QaState = "pending" | "passed" | "failed" | "na";

export interface QaItem {
  key: string;
  label: string;
  state: QaState;
  note?: string;
}

export interface TimelineEvent {
  id: string;
  at: string;
  title: string;
  detail?: string;
  status?: SubmissionStatus;
}

export interface SubmissionStats {
  plays: number;
  /** Click-through rate, percent. */
  ctr: number;
  /** Revenue in USD. Placeholder until ads launch. */
  revenue: number;
}

export interface GameSubmission {
  id: string;
  /** Owner email for user submissions; undefined for seeded demo examples. */
  ownerEmail?: string;
  /** Stable owner auth id (test developers and new submissions). */
  ownerId?: string;
  seeded?: boolean;
  /** Seeded record for a game already published in the catalogue (read-only). */
  catalogueSeed?: boolean;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  description: string;
  howToPlay: string;
  orientation: "portrait" | "landscape" | "both";
  supportsMobile: boolean;
  supportsDesktop: boolean;
  coverGradient: [string, string];
  coverName?: string;
  /** Hover preview (ad) video uploaded by the developer. */
  previewVideoName?: string;
  previewVideoSizeBytes?: number;
  previewVideoDurationSec?: number;
  zipName?: string;
  zipSizeBytes?: number;
  zipFileCount?: number;
  zipIndexPath?: string;
  version: string;
  buildPath?: string;
  status: SubmissionStatus;
  qaChecklist: QaItem[];
  timeline: TimelineEvent[];
  stats: SubmissionStats;
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
}

export const DEVELOPER_CHANGE_EVENT = "kd-developer-change";

const SUBMISSIONS_KEY = "kd_dev_submissions";
const DRAFT_FORM_KEY = "kd_dev_submit_draft";

export const statusMeta: Record<
  SubmissionStatus,
  { label: string; description: string; chipClass: string; dotClass: string }
> = {
  draft: {
    label: "Draft",
    description: "Not submitted yet. Only you can see it.",
    chipClass: "bg-white/10 text-white/80 ring-white/10",
    dotClass: "bg-slate-300"
  },
  in_qa: {
    label: "In QA",
    description: "Our team is checking the build against the QA checklist.",
    chipClass: "bg-violet-500/15 text-violet-300 ring-violet-400/40",
    dotClass: "bg-violet-400"
  },
  changes_requested: {
    label: "Changes requested",
    description: "QA found issues to fix. Update the game and resubmit.",
    chipClass: "bg-amber-400/15 text-amber-200 ring-amber-300/40",
    dotClass: "bg-amber-300"
  },
  test_launch: {
    label: "Test launch",
    description: "Live to a small player group while we measure plays and CTR.",
    chipClass: "bg-violet-400/20 text-violet-100 ring-violet-300/40",
    dotClass: "bg-violet-300"
  },
  published: {
    label: "Published",
    description: "Live for every KhelDuniya player.",
    chipClass: "bg-emerald-400/15 text-emerald-200 ring-emerald-300/40",
    dotClass: "bg-emerald-300"
  },
  rejected: {
    label: "Rejected",
    description: "This submission did not pass review. See the timeline for why.",
    chipClass: "bg-rose-400/15 text-rose-200 ring-rose-300/40",
    dotClass: "bg-rose-300"
  }
};

/** Happy-path pipeline shown in the UI. */
export const pipelineSteps: { status: SubmissionStatus; label: string }[] = [
  { status: "draft", label: "Draft" },
  { status: "in_qa", label: "QA review" },
  { status: "test_launch", label: "Test launch" },
  { status: "published", label: "Published" }
];

/** Index into pipelineSteps for the progress visual. */
export function pipelineIndex(status: SubmissionStatus): number {
  switch (status) {
    case "draft":
      return 0;
    case "in_qa":
    case "changes_requested":
      return 1;
    case "test_launch":
      return 2;
    case "published":
      return 3;
    case "rejected":
      return 1;
  }
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export const coverGradients: [string, string][] = [
  ["#6D28D9", "#06B6D4"],
  ["#D62598", "#6D28D9"],
  ["#F97316", "#FFB81C"],
  ["#059669", "#06B6D4"],
  ["#2563EB", "#7C3AED"],
  ["#DC2626", "#F97316"]
];

export function qaTemplate(state: QaState = "pending"): QaItem[] {
  const items: [string, string][] = [
    ["loads", "Build loads from index.html with no console errors"],
    ["mobile", "Plays well on mobile (touch controls, fits screen)"],
    ["desktop", "Plays well on desktop (mouse / keyboard)"],
    ["size", "Size within limits (50 MB max, 20 MB mobile target)"],
    ["covers", "Cover art provided and readable at small size"],
    ["preview-video", "Preview (ad) video 5-20s, landscape, shows real gameplay"],
    ["no-external", "No external ads, links or trackers inside the game"],
    ["age", "Content fits PEGI 12 or below"],
    ["controls", "How-to-play instructions match the actual controls"],
    ["audio", "Audio starts after first tap and can be muted"],
    ["sdk", "KhelDuniya SDK hooks present (ready when ads launch)"]
  ];
  return items.map(([key, label]) => ({ key, label, state }));
}

function event(title: string, at: string, detail?: string, status?: SubmissionStatus): TimelineEvent {
  return { id: `${at}-${title}`, at, title, detail, status };
}

function seededQa(passedKeys: string[], failed?: { key: string; note: string }): QaItem[] {
  return qaTemplate().map((item) => {
    if (failed && item.key === failed.key)
      return { ...item, state: "failed" as QaState, note: failed.note };
    if (passedKeys.includes(item.key)) return { ...item, state: "passed" as QaState };
    return item;
  });
}

const ALL_QA_KEYS = qaTemplate().map((i) => i.key);

/** Stable demo examples, merged into the list for every signed-in developer. */
export const seededSubmissions: GameSubmission[] = [
  {
    id: "demo-neon-kart-racers",
    seeded: true,
    title: "Neon Kart Racers",
    slug: "neon-kart-racers",
    category: "racing",
    tags: ["kart", "racing", "neon"],
    description:
      "A fast neon kart racer with drift boosts, three tracks and time-trial ghosts. Demo example submission showing the test-launch stage.",
    howToPlay: "Arrow keys or on-screen pedals to drive. Hold drift through corners to charge a boost.",
    orientation: "landscape",
    supportsMobile: true,
    supportsDesktop: true,
    coverGradient: ["#2563EB", "#7C3AED"],
    coverName: "neon-kart-cover.png",
    zipName: "neon-kart-racers.zip",
    zipSizeBytes: 18_400_000,
    zipFileCount: 142,
    zipIndexPath: "index.html",
    version: "1.0.0",
    status: "test_launch",
    qaChecklist: seededQa(ALL_QA_KEYS),
    timeline: [
      event("Draft created", "2026-12-10T10:00:00.000Z", undefined, "draft"),
      event("Submitted for QA", "2026-12-12T09:30:00.000Z", "Build neon-kart-racers.zip (142 files).", "in_qa"),
      event("QA passed", "2026-12-15T14:20:00.000Z", "All checklist items passed.", "test_launch"),
      event("Test launch started", "2026-12-16T08:00:00.000Z", "Shown to a small player group; plays and CTR are being measured.", "test_launch")
    ],
    stats: { plays: 4820, ctr: 6.4, revenue: 0 },
    createdAt: "2026-12-10T10:00:00.000Z",
    updatedAt: "2026-12-16T08:00:00.000Z",
    submittedAt: "2026-12-12T09:30:00.000Z"
  },
  {
    id: "demo-word-reef",
    seeded: true,
    title: "Word Reef",
    slug: "word-reef",
    category: "puzzle",
    tags: ["word", "puzzle", "relaxing"],
    description:
      "Connect letters to form words and grow a coral reef, one level at a time. Demo example submission currently in QA.",
    howToPlay: "Drag across neighbouring letters to spell a word. Find every hidden word to finish the level.",
    orientation: "portrait",
    supportsMobile: true,
    supportsDesktop: true,
    coverGradient: ["#059669", "#06B6D4"],
    coverName: "word-reef-cover.png",
    zipName: "word-reef.zip",
    zipSizeBytes: 9_800_000,
    zipFileCount: 86,
    zipIndexPath: "index.html",
    version: "0.9.2",
    status: "in_qa",
    qaChecklist: seededQa(["loads", "size", "covers", "age"]),
    timeline: [
      event("Draft created", "2026-12-18T11:00:00.000Z", undefined, "draft"),
      event("Submitted for QA", "2026-12-20T16:45:00.000Z", "Build word-reef.zip (86 files).", "in_qa")
    ],
    stats: { plays: 0, ctr: 0, revenue: 0 },
    createdAt: "2026-12-18T11:00:00.000Z",
    updatedAt: "2026-12-20T16:45:00.000Z",
    submittedAt: "2026-12-20T16:45:00.000Z"
  },
  {
    id: "demo-pixel-farm-tycoon",
    seeded: true,
    title: "Pixel Farm Tycoon",
    slug: "pixel-farm-tycoon",
    category: "casual",
    tags: ["idle", "farm", "tycoon"],
    description:
      "Plant, harvest and automate a tiny pixel farm. Demo example submission where QA requested changes.",
    howToPlay: "Tap plots to plant, tap again to harvest. Spend coins on helpers and new fields.",
    orientation: "both",
    supportsMobile: true,
    supportsDesktop: true,
    coverGradient: ["#F97316", "#FFB81C"],
    coverName: "pixel-farm-cover.png",
    zipName: "pixel-farm-tycoon.zip",
    zipSizeBytes: 41_200_000,
    zipFileCount: 620,
    zipIndexPath: "pixel-farm/index.html",
    version: "1.1.0",
    status: "changes_requested",
    qaChecklist: seededQa(["loads", "desktop", "covers", "age", "controls"], {
      key: "size",
      note: "41 MB is under the 50 MB limit but far above the 20 MB mobile target. Compress textures and resubmit."
    }),
    timeline: [
      event("Draft created", "2026-12-05T09:00:00.000Z", undefined, "draft"),
      event("Submitted for QA", "2026-12-08T13:15:00.000Z", "Build pixel-farm-tycoon.zip (620 files).", "in_qa"),
      event(
        "Changes requested",
        "2026-12-11T15:40:00.000Z",
        "Build is 41 MB; please get under the 20 MB mobile target and check touch targets on small screens.",
        "changes_requested"
      )
    ],
    stats: { plays: 0, ctr: 0, revenue: 0 },
    createdAt: "2026-12-05T09:00:00.000Z",
    updatedAt: "2026-12-11T15:40:00.000Z",
    submittedAt: "2026-12-08T13:15:00.000Z"
  }
];

/** Placeholder CTR (percent) for seeded published games, by slug. */
const SEEDED_CTR: Record<string, number> = {
  "neon-snake": 5.8,
  "memory-match": 5.1,
  "bubble-pop": 6.2,
  "reaction-tap": 4.7,
  "brick-breaker": 5.5,
  "sky-hop": 5.3
};

/**
 * Published records for each test developer's live catalogue games.
 * Built from the catalogue so titles, covers, stats and build paths can
 * never drift from what players see. Owner-only: listSubmissions and
 * getSubmission only expose a record to its owner.
 */
export const seededPublishedSubmissions: GameSubmission[] = testDevelopers.flatMap((dev) =>
  gamesByDeveloper(dev.username).map((game) => {
    const publishedAt = `${game.publishedAt}T09:00:00.000Z`;
    return {
      id: `seeded-published-${game.slug}`,
      ownerId: dev.id,
      ownerEmail: dev.email,
      catalogueSeed: true,
      title: game.title,
      slug: game.slug,
      category: game.category,
      tags: game.tags,
      description: game.description,
      howToPlay: game.instructions,
      orientation: game.orientation,
      supportsMobile: game.supportsMobile,
      supportsDesktop: game.supportsDesktop,
      coverGradient: game.gradient,
      coverName: `${game.slug}-cover.png`,
      previewVideoName: `${game.slug}-preview.webm`,
      previewVideoDurationSec: 4,
      zipName: `${game.slug}.zip`,
      zipSizeBytes: 4_200_000,
      zipFileCount: 24,
      zipIndexPath: "index.html",
      version: "1.0.0",
      buildPath: game.buildPath,
      status: "published" as SubmissionStatus,
      qaChecklist: seededQa(ALL_QA_KEYS),
      timeline: [
        event("Draft created", publishedAt, undefined, "draft"),
        event("Submitted for QA", publishedAt, `Build ${game.slug}.zip.`, "in_qa"),
        event("QA passed", publishedAt, "All checklist items passed.", "test_launch"),
        event("Published", publishedAt, "Live for every KhelDuniya player.", "published")
      ],
      stats: { plays: game.plays, ctr: SEEDED_CTR[game.slug] ?? 5.0, revenue: 0 },
      createdAt: publishedAt,
      updatedAt: publishedAt,
      submittedAt: publishedAt
    };
  })
);

/* ------------------------------------------------------------------ */
/* Local store                                                         */
/* ------------------------------------------------------------------ */

function emitChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(DEVELOPER_CHANGE_EVENT));
  }
}

function readUserSubmissions(): GameSubmission[] {
  try {
    const raw = localStorage.getItem(SUBMISSIONS_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as GameSubmission[]) : [];
  } catch {
    return [];
  }
}

function writeUserSubmissions(list: GameSubmission[]) {
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(list));
  emitChange();
}

function ownsSubmission(
  submission: GameSubmission,
  ownerEmail?: string,
  ownerId?: string
): boolean {
  if (ownerId && submission.ownerId) return submission.ownerId === ownerId;
  return Boolean(ownerEmail) && submission.ownerEmail === ownerEmail;
}

/**
 * Submissions visible to the signed-in developer:
 *  - their own submissions (matched by ownerId, falling back to email for
 *    records created before ownerId existed),
 *  - for a seeded test developer, their published catalogue games - and
 *    only theirs; the generic demo examples are not shown to them,
 *  - for any other signed-in developer, the seeded demo examples, as before.
 * With no owner (signed out) only the demo examples are returned.
 */
export function listSubmissions(ownerEmail?: string, ownerId?: string): GameSubmission[] {
  const testDeveloper =
    (ownerId ? getDeveloperById(ownerId) : undefined) ??
    (ownerEmail ? getDeveloperByEmail(ownerEmail) : undefined);
  const mine = readUserSubmissions().filter((s) => ownsSubmission(s, ownerEmail, ownerId));
  const extras = testDeveloper
    ? seededPublishedSubmissions.filter((s) => s.ownerId === testDeveloper.id)
    : seededSubmissions;
  return [...mine, ...extras].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getSubmission(
  id: string,
  ownerEmail?: string,
  ownerId?: string
): GameSubmission | null {
  const seeded = seededSubmissions.find((s) => s.id === id);
  if (seeded) return seeded;
  const published = seededPublishedSubmissions.find((s) => s.id === id);
  if (published) return ownsSubmission(published, ownerEmail, ownerId) ? published : null;
  const found = readUserSubmissions().find((s) => s.id === id);
  if (!found) return null;
  return ownsSubmission(found, ownerEmail, ownerId) ? found : null;
}

export interface SubmissionInput {
  ownerEmail: string;
  ownerId?: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  description: string;
  howToPlay: string;
  orientation: GameSubmission["orientation"];
  supportsMobile: boolean;
  supportsDesktop: boolean;
  coverGradient: [string, string];
  coverName?: string;
  /** Hover preview (ad) video uploaded by the developer. */
  previewVideoName?: string;
  previewVideoSizeBytes?: number;
  previewVideoDurationSec?: number;
  zipName?: string;
  zipSizeBytes?: number;
  zipFileCount?: number;
  zipIndexPath?: string;
}

function newId(): string {
  const buf = new Uint8Array(6);
  crypto.getRandomValues(buf);
  return `sub-${Array.from(buf, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}

export function createSubmission(
  input: SubmissionInput,
  status: SubmissionStatus = "draft"
): GameSubmission {
  const now = new Date().toISOString();
  const submission: GameSubmission = {
    ...input,
    id: newId(),
    version: "1.0.0",
    status,
    qaChecklist: qaTemplate(),
    timeline: [
      event("Draft created", now, undefined, "draft"),
      ...(status === "in_qa"
        ? [event("Submitted for QA", now, input.zipName ? `Build ${input.zipName}.` : undefined, "in_qa" as SubmissionStatus)]
        : [])
    ],
    stats: { plays: 0, ctr: 0, revenue: 0 },
    createdAt: now,
    updatedAt: now,
    submittedAt: status === "in_qa" ? now : undefined
  };
  writeUserSubmissions([submission, ...readUserSubmissions()]);
  return submission;
}

export function updateSubmission(
  id: string,
  patch: Partial<SubmissionInput> & { status?: SubmissionStatus }
): GameSubmission | null {
  const list = readUserSubmissions();
  const index = list.findIndex((s) => s.id === id);
  if (index === -1) return null;
  const now = new Date().toISOString();
  const current = list[index];
  const next: GameSubmission = {
    ...current,
    ...patch,
    updatedAt: now,
    submittedAt:
      patch.status === "in_qa" && current.status !== "in_qa" ? now : current.submittedAt,
    timeline:
      patch.status && patch.status !== current.status
        ? [
            ...current.timeline,
            event(
              patch.status === "in_qa" ? "Submitted for QA" : `Status: ${statusMeta[patch.status].label}`,
              now,
              patch.zipName ? `Build ${patch.zipName}.` : undefined,
              patch.status
            )
          ]
        : current.timeline
  };
  list[index] = next;
  writeUserSubmissions(list);
  return next;
}

export function submitForQa(id: string): GameSubmission | null {
  return updateSubmission(id, { status: "in_qa" });
}

export function deleteSubmission(id: string): boolean {
  const list = readUserSubmissions();
  const next = list.filter((s) => s.id !== id);
  if (next.length === list.length) return false;
  writeUserSubmissions(next);
  return true;
}

/* ------------------------------------------------------------------ */
/* Submit-form autosave (fields only; files cannot be persisted)       */
/* ------------------------------------------------------------------ */

export interface SubmitFormDraft {
  editingId?: string;
  title: string;
  slug: string;
  slugTouched: boolean;
  category: string;
  tags: string;
  description: string;
  howToPlay: string;
  orientation: GameSubmission["orientation"];
  supportsMobile: boolean;
  supportsDesktop: boolean;
  coverGradient: [string, string];
  coverName?: string;
  /** Hover preview (ad) video uploaded by the developer. */
  previewVideoName?: string;
  previewVideoSizeBytes?: number;
  previewVideoDurationSec?: number;
  zipName?: string;
  zipSizeBytes?: number;
  zipFileCount?: number;
  zipIndexPath?: string;
  savedAt: string;
}

export function saveDraftForm(draft: SubmitFormDraft) {
  try {
    localStorage.setItem(DRAFT_FORM_KEY, JSON.stringify(draft));
  } catch {
    // Storage full/blocked: autosave is best-effort.
  }
}

export function loadDraftForm(): SubmitFormDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_FORM_KEY);
    return raw ? (JSON.parse(raw) as SubmitFormDraft) : null;
  } catch {
    return null;
  }
}

export function clearDraftForm() {
  localStorage.removeItem(DRAFT_FORM_KEY);
}

export function formatBytes(bytes?: number): string {
  if (!bytes && bytes !== 0) return "-";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
