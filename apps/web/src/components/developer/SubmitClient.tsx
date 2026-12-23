"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { isDemoMode } from "@/lib/auth";
import { categories } from "@/lib/games";
import {
  clearDraftForm,
  coverGradients,
  createSubmission,
  formatBytes,
  getSubmission,
  loadDraftForm,
  saveDraftForm,
  slugify,
  updateSubmission,
  type GameSubmission,
  type SubmissionInput
} from "@/lib/developer";
import { inspectZip, type ZipInspection } from "@/lib/zip";
import {
  AlertIcon,
  ArchiveIcon,
  CheckIcon,
  ChevronIcon,
  CodeIcon,
  ImageIcon,
  PlayIcon,
  SendIcon,
  UploadIcon
} from "@/components/icons";
import PageHeader from "@/components/PageHeader";
import { FormAlert, SignInPrompt, fieldErrorClass, inputClass, labelClass } from "@/components/auth/AuthShell";
import { useAuthUser } from "@/components/auth/useAuthUser";

const stepLabels = ["Game details", "Cover art", "Game build (ZIP)", "Review & submit"];

interface FormState {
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
  previewVideoName?: string;
  previewVideoSizeBytes?: number;
  previewVideoDurationSec?: number;
  zipName?: string;
  zipSizeBytes?: number;
  zipFileCount?: number;
  zipIndexPath?: string;
}

const emptyForm: FormState = {
  title: "",
  slug: "",
  slugTouched: false,
  category: "puzzle",
  tags: "",
  description: "",
  howToPlay: "",
  orientation: "both",
  supportsMobile: true,
  supportsDesktop: true,
  coverGradient: coverGradients[0]
};

export default function SubmitClient() {
  const router = useRouter();
  const params = useSearchParams();
  const draftId = params.get("draft");
  const user = useAuthUser();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [zipResult, setZipResult] = useState<ZipInspection | null>(null);
  const [zipBusy, setZipBusy] = useState(false);
  const [busy, setBusy] = useState(false);
  const hydrated = useRef(false);

  // Hydrate from ?draft=<id> (edit an existing submission) or the autosaved form.
  useEffect(() => {
    if (!user || hydrated.current) return;
    hydrated.current = true;
    if (draftId) {
      const existing = getSubmission(draftId, user.email, user.id);
      if (existing && !existing.seeded && !existing.catalogueSeed) {
        setEditingId(existing.id);
        setForm({
          title: existing.title,
          slug: existing.slug,
          slugTouched: true,
          category: existing.category,
          tags: existing.tags.join(", "),
          description: existing.description,
          howToPlay: existing.howToPlay,
          orientation: existing.orientation,
          supportsMobile: existing.supportsMobile,
          supportsDesktop: existing.supportsDesktop,
          coverGradient: existing.coverGradient,
          coverName: existing.coverName,
          previewVideoName: existing.previewVideoName,
          previewVideoSizeBytes: existing.previewVideoSizeBytes,
          previewVideoDurationSec: existing.previewVideoDurationSec,
          zipName: existing.zipName,
          zipSizeBytes: existing.zipSizeBytes,
          zipFileCount: existing.zipFileCount,
          zipIndexPath: existing.zipIndexPath
        });
        setNotice(
          existing.status === "changes_requested"
            ? "Editing after QA feedback. Fix the issues, re-check the ZIP, then resubmit."
            : "Editing your draft submission."
        );
        return;
      }
      setFormError("That draft could not be found on this device. Starting a new submission.");
    }
    const saved = loadDraftForm();
    if (saved && (saved.title || saved.description)) {
      const { savedAt: _savedAt, editingId: savedEditingId, ...rest } = saved;
      setForm({ ...emptyForm, ...rest });
      setEditingId(savedEditingId);
      setNotice("Restored your autosaved draft from this device.");
    }
  }, [user, draftId]);

  // Autosave (fields only; uploaded files cannot be persisted in localStorage).
  useEffect(() => {
    if (!hydrated.current) return;
    const timer = setTimeout(() => {
      saveDraftForm({ ...form, editingId, savedAt: new Date().toISOString() });
    }, 400);
    return () => clearTimeout(timer);
  }, [form, editingId]);

  useEffect(() => {
    return () => {
      if (coverPreview) URL.revokeObjectURL(coverPreview);
    };
  }, [coverPreview]);

  const tagList = useMemo(
    () =>
      form.tags
        .split(",")
        .map((t) => slugify(t))
        .filter(Boolean)
        .slice(0, 8),
    [form.tags]
  );

  if (user === undefined) {
    return <p className="py-10 text-center text-sm text-muted">Loading...</p>;
  }

  if (!user) {
    return (
      <div className="py-4">
        <PageHeader
          title="Submit your game"
          subtitle="Publish your HTML5 game on KhelDuniya in four steps."
          icon={<CodeIcon className="h-7 w-7" />}
          crumbs={[{ href: "/developer", label: "Developer" }, { label: "Submit" }]}
          path="/developer/submit"
        />
        <SignInPrompt
          title="Sign in to submit a game"
          message="Submissions are tied to your account so you can track QA status, test-launch stats and revenue."
          next="/developer/submit"
        />
      </div>
    );
  }

  function patch(part: Partial<FormState>) {
    setForm((f) => ({ ...f, ...part }));
  }

  function validateStep(current: number): boolean {
    const next: Record<string, string> = {};
    if (current === 0) {
      if (form.title.trim().length < 3) next.title = "Game title needs at least 3 characters.";
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug))
        next.slug = "Slug can only use lowercase letters, numbers and hyphens.";
      if (form.description.trim().length < 40)
        next.description = `Description needs at least 40 characters (${form.description.trim().length}/40).`;
      if (form.howToPlay.trim().length < 10)
        next.howToPlay = "Tell players how to play (at least 10 characters).";
      if (!form.supportsMobile && !form.supportsDesktop)
        next.platforms = "Choose at least one platform: mobile or desktop.";
    }
    if (current === 2) {
      if (!form.zipName) next.zip = "Choose your game ZIP to continue. You can still save a draft without it.";
      else if (zipResult && !zipResult.ok) next.zip = "Fix the ZIP problems above before continuing.";
      else if (!form.zipIndexPath)
        next.zip = "Please re-select the ZIP so we can verify index.html in this session.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildInput(): SubmissionInput {
    return {
      ownerEmail: user!.email,
      ownerId: user!.id,
      title: form.title.trim(),
      slug: form.slug,
      category: form.category,
      tags: tagList,
      description: form.description.trim(),
      howToPlay: form.howToPlay.trim(),
      orientation: form.orientation,
      supportsMobile: form.supportsMobile,
      supportsDesktop: form.supportsDesktop,
      coverGradient: form.coverGradient,
      coverName: form.coverName,
      previewVideoName: form.previewVideoName,
      previewVideoSizeBytes: form.previewVideoSizeBytes,
      previewVideoDurationSec: form.previewVideoDurationSec,
      zipName: form.zipName,
      zipSizeBytes: form.zipSizeBytes,
      zipFileCount: form.zipFileCount,
      zipIndexPath: form.zipIndexPath
    };
  }

  function saveDraft() {
    setFormError("");
    if (form.title.trim().length < 3) {
      setErrors({ title: "Give your game a title before saving a draft." });
      setStep(0);
      return;
    }
    const input = buildInput();
    if (!input.slug) input.slug = slugify(input.title);
    const saved = editingId
      ? updateSubmission(editingId, input)
      : createSubmission(input, "draft");
    if (!saved) {
      setFormError("This draft no longer exists on this device.");
      return;
    }
    setEditingId(saved.id);
    setNotice(`Draft saved on this device (${new Date().toLocaleTimeString()}).`);
  }

  function submit() {
    setFormError("");
    if (!validateStep(0)) {
      setStep(0);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    setBusy(true);
    const input = buildInput();
    const saved = editingId
      ? updateSubmission(editingId, { ...input, status: "in_qa" })
      : createSubmission(input, "in_qa");
    if (!saved) {
      setBusy(false);
      setFormError("This submission no longer exists on this device.");
      return;
    }
    clearDraftForm();
    router.push(`/developer/games/${saved.id}`);
  }

  async function onZipChosen(file: File | undefined) {
    if (!file) return;
    setZipBusy(true);
    setZipResult(null);
    const result = await inspectZip(file);
    setZipResult(result);
    setZipBusy(false);
    patch({
      zipName: file.name,
      zipSizeBytes: file.size,
      zipFileCount: result.fileCount || undefined,
      zipIndexPath: result.indexPath
    });
    setErrors((e) => ({ ...e, zip: "" }));
  }

  function onCoverChosen(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((e) => ({ ...e, cover: "Cover must be an image file (PNG or JPG recommended)." }));
      return;
    }
    setErrors((e) => ({ ...e, cover: "" }));
    if (coverPreview) URL.revokeObjectURL(coverPreview);
    setCoverPreview(URL.createObjectURL(file));
    patch({ coverName: file.name });
  }

  function onPreviewVideoChosen(file: File | undefined) {
    if (!file) return;
    const fail = (msg: string) => setErrors((e) => ({ ...e, previewVideo: msg }));
    if (!["video/mp4", "video/webm"].includes(file.type)) {
      fail("Preview video must be MP4 or WebM.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      fail(`Preview video is ${formatBytes(file.size)} - maximum is 20 MB.`);
      return;
    }
    const url = URL.createObjectURL(file);
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.onloadedmetadata = () => {
      const duration = probe.duration;
      const ratio = probe.videoWidth / Math.max(1, probe.videoHeight);
      if (!Number.isFinite(duration) || duration < 5 || duration > 20) {
        URL.revokeObjectURL(url);
        fail(`Preview video must be 5-20 seconds (yours is ${Math.round(duration || 0)}s).`);
        return;
      }
      if (ratio < 1.4) {
        URL.revokeObjectURL(url);
        fail("Preview video should be landscape 16:9 so it fills the game tile.");
        return;
      }
      setErrors((e) => ({ ...e, previewVideo: "" }));
      if (videoPreview) URL.revokeObjectURL(videoPreview);
      setVideoPreview(url);
      patch({
        previewVideoName: file.name,
        previewVideoSizeBytes: file.size,
        previewVideoDurationSec: Math.round(duration)
      });
    };
    probe.onerror = () => {
      URL.revokeObjectURL(url);
      fail("That video could not be read. Try an MP4 (H.264) or WebM file.");
    };
    probe.src = url;
  }

  return (
    <div className="py-4">
      <PageHeader
        title={editingId ? "Edit submission" : "Submit your game"}
        subtitle="Four steps: details, cover art + preview video, your HTML5 ZIP build, then review. Drafts autosave on this device."
        icon={<SendIcon className="h-6 w-6" />}
        crumbs={[
          { href: "/developer", label: "Developer" },
          { href: "/developer/games", label: "My games" },
          { label: "Submit" }
        ]}
        path="/developer/submit"
      />

      <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Submission steps">
        {stepLabels.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => {
                if (i < step || validateStep(step)) setStep(i);
              }}
              aria-current={i === step ? "step" : undefined}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-[13px] font-semibold ring-1 transition ${
                i === step
                  ? "bg-violet-600 text-white ring-white/10"
                  : i < step
                    ? "bg-[#23232b] text-violet-200 ring-white/[0.08] hover:bg-[#2a2a33]"
                    : "bg-[#1c1c22] text-white/55 ring-white/[0.06] hover:bg-[#23232b]"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                  i < step ? "bg-emerald-400/25 text-emerald-200" : "bg-white/15 text-white"
                }`}
              >
                {i < step ? <CheckIcon className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className="min-w-0 truncate">{label}</span>
            </button>
          </li>
        ))}
      </ol>

      <section className="panel mt-4 rounded-lg p-5 sm:p-6">
        {notice && (
          <div className="mb-5">
            <FormAlert kind="success" message={notice} />
          </div>
        )}
        {formError && (
          <div className="mb-5">
            <FormAlert kind="error" message={formError} />
          </div>
        )}

        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="title" className={labelClass}>Game title</label>
              <input
                id="title"
                value={form.title}
                onChange={(e) => {
                  const title = e.target.value;
                  patch({
                    title,
                    slug: form.slugTouched ? form.slug : slugify(title)
                  });
                }}
                placeholder="e.g. Neon Kart Racers"
                maxLength={80}
                aria-invalid={Boolean(errors.title)}
                className={inputClass}
              />
              {errors.title && <p className={fieldErrorClass}><AlertIcon className="h-3.5 w-3.5" /> {errors.title}</p>}
            </div>
            <div>
              <label htmlFor="slug" className={labelClass}>URL slug</label>
              <input
                id="slug"
                value={form.slug}
                onChange={(e) => patch({ slug: slugify(e.target.value), slugTouched: true })}
                placeholder="neon-kart-racers"
                aria-invalid={Boolean(errors.slug)}
                className={inputClass}
              />
              <p className="mt-1.5 text-xs text-muted">khelduniya.gg/game/{form.slug || "your-game"}</p>
              {errors.slug && <p className={fieldErrorClass}><AlertIcon className="h-3.5 w-3.5" /> {errors.slug}</p>}
            </div>
            <div>
              <label htmlFor="category" className={labelClass}>Category</label>
              <select
                id="category"
                value={form.category}
                onChange={(e) => patch({ category: e.target.value })}
                className={`${inputClass} appearance-none [&>option]:bg-surface`}
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="tags" className={labelClass}>Tags (comma separated, max 8)</label>
              <input
                id="tags"
                value={form.tags}
                onChange={(e) => patch({ tags: e.target.value })}
                placeholder="racing, kart, neon"
                className={inputClass}
              />
              {tagList.length > 0 && (
                <p className="mt-2 flex flex-wrap gap-1.5">
                  {tagList.map((t) => (
                    <span key={t} className="chip !bg-white/[0.07] text-violet-200">{t}</span>
                  ))}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="description" className={labelClass}>Description</label>
              <textarea
                id="description"
                value={form.description}
                onChange={(e) => patch({ description: e.target.value })}
                rows={4}
                maxLength={1200}
                placeholder="What is your game about? What makes it fun? (at least 40 characters)"
                aria-invalid={Boolean(errors.description)}
                className={`${inputClass} resize-y`}
              />
              {errors.description && <p className={fieldErrorClass}><AlertIcon className="h-3.5 w-3.5" /> {errors.description}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="how-to-play" className={labelClass}>How to play</label>
              <textarea
                id="how-to-play"
                value={form.howToPlay}
                onChange={(e) => patch({ howToPlay: e.target.value })}
                rows={3}
                maxLength={600}
                placeholder="Controls on mobile and desktop, and how to win."
                aria-invalid={Boolean(errors.howToPlay)}
                className={`${inputClass} resize-y`}
              />
              {errors.howToPlay && <p className={fieldErrorClass}><AlertIcon className="h-3.5 w-3.5" /> {errors.howToPlay}</p>}
            </div>
            <fieldset>
              <legend className={labelClass}>Orientation</legend>
              <div className="flex gap-2">
                {(["portrait", "landscape", "both"] as const).map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => patch({ orientation: o })}
                    aria-pressed={form.orientation === o}
                    className={`flex-1 rounded-lg px-3 py-2.5 text-[13px] font-semibold capitalize ring-1 transition ${
                      form.orientation === o
                        ? "bg-violet-600 text-white ring-white/10"
                        : "bg-[#23232b] text-white/60 ring-white/[0.06] hover:bg-[#2a2a33] hover:text-white"
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className={labelClass}>Platforms</legend>
              <div className="flex gap-2">
                {(
                  [
                    { key: "supportsMobile", label: "Mobile" },
                    { key: "supportsDesktop", label: "Desktop" }
                  ] as const
                ).map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => patch({ [key]: !form[key] } as Partial<FormState>)}
                    aria-pressed={form[key]}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-[13px] font-semibold ring-1 transition ${
                      form[key]
                        ? "bg-violet-600 text-white ring-white/10"
                        : "bg-[#23232b] text-white/60 ring-white/[0.06] hover:bg-[#2a2a33] hover:text-white"
                    }`}
                  >
                    {form[key] && <CheckIcon className="h-3.5 w-3.5" />} {label}
                  </button>
                ))}
              </div>
              {errors.platforms && <p className={fieldErrorClass}><AlertIcon className="h-3.5 w-3.5" /> {errors.platforms}</p>}
            </fieldset>
          </div>
        )}

        {step === 1 && (
          <div className="grid items-start gap-6 sm:grid-cols-2">
            <div>
              <span className={labelClass}>Cover preview</span>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-white/10">
                {coverPreview ? (
                  // Object-URL preview of the developer's own upload.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={coverPreview} alt="Cover preview" className="h-full w-full object-cover" />
                ) : (
                  <span
                    className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
                    style={{ background: `linear-gradient(135deg, ${form.coverGradient[0]}, ${form.coverGradient[1]})` }}
                  >
                    <PlayIcon className="h-12 w-12 text-white/90" />
                    <span className="text-xl font-bold text-white">
                      {form.title.trim() || "Your game title"}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white/75">
                      Gradient fallback cover
                    </span>
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {form.coverName
                  ? `Selected: ${form.coverName}. The file itself uploads with the API launch; the name is saved with your draft.`
                  : "No cover uploaded yet. A branded gradient cover is generated automatically, and QA will ask for real art before full launch."}
              </p>
            </div>
            <div className="space-y-5">
              <div>
                <span className={labelClass}>Upload cover image</span>
                <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-white/20 bg-[#17171d] px-6 py-7 text-center transition hover:bg-[#1c1c22]">
                  <ImageIcon className="h-8 w-8 text-violet-300" />
                  <span className="text-sm font-bold text-white">Choose a PNG or JPG</span>
                  <span className="text-xs text-muted">Recommended 800 x 600 or larger, readable at thumbnail size.</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="sr-only"
                    onChange={(e) => onCoverChosen(e.target.files?.[0])}
                  />
                </label>
                {errors.cover && <p className={fieldErrorClass}><AlertIcon className="h-3.5 w-3.5" /> {errors.cover}</p>}
              </div>
              <div>
                <span className={labelClass}>Or pick a gradient fallback</span>
                <div className="flex flex-wrap gap-2.5">
                  {coverGradients.map((gradient) => {
                    const selected =
                      gradient[0] === form.coverGradient[0] && gradient[1] === form.coverGradient[1];
                    return (
                      <button
                        key={gradient.join("-")}
                        type="button"
                        aria-label={`Gradient ${gradient[0]} to ${gradient[1]}`}
                        aria-pressed={selected}
                        onClick={() => patch({ coverGradient: gradient })}
                        className={`h-11 w-16 rounded-lg ring-2 transition hover:scale-105 ${
                          selected ? "ring-2 ring-violet-400" : "ring-white/10"
                        }`}
                        style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="sm:col-span-2">
              <span className={labelClass}>Preview (ad) video - plays when a player hovers your game tile</span>
              <p className="mb-2 text-xs leading-relaxed text-muted">
                Make a 5-20 second gameplay video (MP4 or WebM, landscape 16:9, max 20 MB).
                It plays muted on hover so players instantly see how your game plays.
                Record real gameplay, start with the most exciting moment, no logos or text overlays.
              </p>
              {videoPreview ? (
                <video src={videoPreview} muted loop autoPlay playsInline controls className="aspect-video w-full max-w-md rounded-lg bg-black ring-1 ring-white/10" />
              ) : null}
              <label className="mt-2 flex max-w-md cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-white/20 bg-[#17171d] px-6 py-6 text-center transition hover:bg-[#1c1c22]">
                <PlayIcon className="h-8 w-8 text-violet-300" />
                <span className="text-sm font-bold text-white">{form.previewVideoName ? "Choose a different preview video" : "Upload preview video"}</span>
                <span className="text-xs text-muted">
                  {form.previewVideoName
                    ? `${form.previewVideoName} (${formatBytes(form.previewVideoSizeBytes)}, ${form.previewVideoDurationSec ?? "?"}s). File uploads with the API launch; details are saved with your draft.`
                    : "MP4/WebM, 5-20 seconds, 16:9, up to 20 MB."}
                </span>
                <input type="file" accept="video/mp4,video/webm" className="sr-only" onChange={(e) => onPreviewVideoChosen(e.target.files?.[0])} />
              </label>
              {errors.previewVideo && <p className={fieldErrorClass}><AlertIcon className="h-3.5 w-3.5" /> {errors.previewVideo}</p>}
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <label className="flex cursor-pointer flex-col items-center gap-2.5 rounded-lg border border-dashed border-white/20 bg-[#17171d] px-6 py-8 text-center transition hover:bg-[#1c1c22]">
              <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-violet-600 text-white ring-1 ring-white/10">
                <UploadIcon className="h-7 w-7" />
              </span>
              <span className="text-lg font-bold text-white">
                {form.zipName ? "Choose a different ZIP" : "Upload your game ZIP"}
              </span>
              <span className="max-w-md text-sm leading-relaxed text-muted">
                .zip only, 50 MB maximum (20 MB mobile target). index.html must be at the root
                or inside a single top folder. We inspect the archive in your browser first.
              </span>
              <input
                type="file"
                accept=".zip,application/zip"
                className="sr-only"
                onChange={(e) => onZipChosen(e.target.files?.[0])}
              />
            </label>

            {zipBusy && <p className="mt-4 text-sm font-semibold text-violet-300">Inspecting ZIP contents...</p>}

            {form.zipName && !zipBusy && (
              <div className="mt-5 rounded-lg bg-[#17171d] p-4 ring-1 ring-white/[0.06]">
                <p className="flex items-center gap-2.5 text-base font-bold text-white">
                  <ArchiveIcon className="h-5 w-5 text-violet-300" />
                  <span className="min-w-0 truncate">{form.zipName}</span>
                </p>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">Size</dt>
                    <dd className="mt-0.5 font-bold text-white">{formatBytes(form.zipSizeBytes)}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">Files</dt>
                    <dd className="mt-0.5 font-bold text-white">{form.zipFileCount ?? "-"}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">Entry file</dt>
                    <dd className="mt-0.5 truncate font-bold text-white">{form.zipIndexPath ?? "Not verified"}</dd>
                  </div>
                </dl>
                {zipResult?.ok && (
                  <p className="mt-4 flex items-center gap-2 text-sm font-bold text-emerald-300">
                    <CheckIcon className="h-4 w-4" /> ZIP looks good: {zipResult.fileCount} files, entry at {zipResult.indexPath}.
                  </p>
                )}
                {zipResult && zipResult.entries.length > 0 && (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-[13px] font-bold text-violet-300">
                      Show first files in archive
                    </summary>
                    <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto rounded-lg bg-black/25 p-3 font-mono text-xs text-white/70">
                      {zipResult.entries.slice(0, 40).map((entry) => (
                        <li key={entry} className="truncate">{entry}</li>
                      ))}
                      {zipResult.entries.length > 40 && (
                        <li className="text-muted">...and {zipResult.entries.length - 40} more</li>
                      )}
                    </ul>
                  </details>
                )}
              </div>
            )}

            {zipResult?.warnings.map((w) => (
              <p key={w} className="mt-3 flex items-start gap-2 text-sm font-semibold text-amber-200">
                <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" /> {w}
              </p>
            ))}
            {zipResult?.errors.map((err) => (
              <p key={err} className="mt-3 flex items-start gap-2 text-sm font-semibold text-rose-300">
                <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" /> {err}
              </p>
            ))}
            {errors.zip && <p className={fieldErrorClass}><AlertIcon className="h-3.5 w-3.5" /> {errors.zip}</p>}
            {isDemoMode && (
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Demo mode: the ZIP is inspected on this device and its details are saved with the
                submission. The build file itself uploads when the developer API launches.
              </p>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="grid items-start gap-6 sm:grid-cols-[220px_1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-white/10">
              {coverPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={coverPreview} alt="Cover preview" className="h-full w-full object-cover" />
              ) : (
                <span
                  className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center"
                  style={{ background: `linear-gradient(135deg, ${form.coverGradient[0]}, ${form.coverGradient[1]})` }}
                >
                  <PlayIcon className="h-10 w-10 text-white/90" />
                  <span className="text-base font-bold text-white">
                    {form.title.trim() || "Your game title"}
                  </span>
                </span>
              )}
            </div>
            <dl className="grid gap-x-6 gap-y-3.5 text-sm sm:grid-cols-2">
              {[
                ["Title", form.title || "-"],
                ["Slug", form.slug || "-"],
                ["Category", categories.find((c) => c.slug === form.category)?.name ?? form.category],
                ["Tags", tagList.join(", ") || "None"],
                ["Orientation", form.orientation],
                [
                  "Platforms",
                  [form.supportsMobile && "Mobile", form.supportsDesktop && "Desktop"]
                    .filter(Boolean)
                    .join(" + ") || "None"
                ],
                ["Cover", form.coverName ?? "Gradient fallback"],
                ["Preview video", form.previewVideoName ? `${form.previewVideoName} (${form.previewVideoDurationSec ?? "?"}s)` : "None - hover will show cover only"],
                [
                  "Build",
                  form.zipName
                    ? `${form.zipName} (${formatBytes(form.zipSizeBytes)}, ${form.zipFileCount ?? "?"} files)`
                    : "No ZIP chosen"
                ]
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</dt>
                  <dd className="mt-0.5 font-semibold capitalize text-white">{value}</dd>
                </div>
              ))}
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">Description</dt>
                <dd className="mt-0.5 leading-relaxed text-white/70">{form.description || "-"}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-muted">How to play</dt>
                <dd className="mt-0.5 leading-relaxed text-white/70">{form.howToPlay || "-"}</dd>
              </div>
            </dl>
            <p className="text-sm leading-relaxed text-muted sm:col-span-2">
              Submitting sends the game to QA review. You can track the checklist, timeline and
              test-launch stats from My games. Content must fit PEGI 12 or below with no external
              ads or links inside the game.
            </p>
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-5">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="btn-secondary flex items-center gap-1 rounded-lg px-4 py-2.5 text-sm font-semibold"
            >
              <ChevronIcon dir="left" className="h-4 w-4" /> Back
            </button>
          )}
          <button
            type="button"
            onClick={saveDraft}
            className="rounded-lg bg-[#23232b] px-4 py-2.5 text-sm font-semibold text-violet-200 ring-1 ring-white/[0.08] transition hover:bg-[#2a2a33]"
          >
            Save draft
          </button>
          <span className="flex-1" />
          {step < 3 ? (
            <button
              type="button"
              onClick={() => {
                if (validateStep(step)) setStep(step + 1);
              }}
              className="btn-primary flex items-center gap-1 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
            >
              Continue <ChevronIcon className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={busy}
              className="btn-primary flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
            >
              <SendIcon className="h-4 w-4" /> {busy ? "Submitting..." : "Submit for QA"}
            </button>
          )}
        </div>
        <p className="mt-4 text-xs text-muted">
          Drafts autosave on this device.{" "}
          <Link href="/developer/games" className="font-semibold text-violet-300 hover:text-violet-200">
            View my games
          </Link>
        </p>
      </section>
    </div>
  );
}
