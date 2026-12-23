"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Game } from "@/lib/games";
import { track } from "@/lib/analytics";

/**
 * Hover preview (ad) video, CrazyGames style: resting the mouse on a tile
 * for ~250ms crossfades the cover into the developer's muted looping
 * preview video so players see how the game plays before clicking.
 *
 * Seeded catalogue previews ship as base64 WebM text files (snapshot push
 * is text-only); they are fetched lazily on first hover and turned into a
 * blob URL. Developer uploads in production are plain MP4/WebM URLs and
 * play directly. Nothing loads until hover (preload="none").
 */

const blobCache = new Map<string, string>();

async function resolveSrc(url: string): Promise<string> {
  if (!url.endsWith(".txt")) return url;
  const cached = blobCache.get(url);
  if (cached) return cached;
  const res = await fetch(url);
  const b64 = (await res.text()).trim();
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const blobUrl = URL.createObjectURL(new Blob([bytes], { type: "video/webm" }));
  blobCache.set(url, blobUrl);
  return blobUrl;
}

function previewsAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return false;
  return true;
}

export function useHoverPreview(game: Game) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const timer = useRef<number | null>(null);
  const [active, setActive] = useState(false);

  const stop = useCallback(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
    setActive(false);
  }, []);

  const start = useCallback(() => {
    if (!game.previewVideoUrl || !previewsAllowed()) return;
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      const v = videoRef.current;
      if (!v) return;
      // One preview at a time across the whole page.
      document
        .querySelectorAll<HTMLVideoElement>("video[data-hover-preview]")
        .forEach((other) => {
          if (other !== v) other.pause();
        });
      try {
        if (!v.src) v.src = await resolveSrc(game.previewVideoUrl!);
        await v.play();
        setActive(true);
        track("preview_video_play", { slug: game.slug });
      } catch {
        // Autoplay refused or fetch failed: cover stays, no harm.
      }
    }, 250);
  }, [game.previewVideoUrl, game.slug]);

  useEffect(() => stop, [stop]);

  return {
    videoRef,
    active,
    hoverProps: {
      onMouseEnter: start,
      onMouseLeave: stop,
      onFocus: start,
      onBlur: stop
    }
  };
}

export function PreviewVideo({
  game,
  videoRef,
  active
}: {
  game: Game;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  active: boolean;
}) {
  if (!game.previewVideoUrl) return null;
  return (
    <>
      <video
        ref={videoRef}
        data-hover-preview={game.slug}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />
      {active && (
        <span className="pointer-events-none absolute right-1.5 top-1.5 rounded bg-black/70 px-1.5 py-px text-[8px] font-bold uppercase tracking-wide text-white">
          Preview
        </span>
      )}
    </>
  );
}
