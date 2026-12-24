"use client";

import { useEffect, useRef, useState } from "react";
import type { Game } from "@/lib/games";
import { track } from "@/lib/analytics";
import {
  getUserRating,
  isFavorite,
  pushRecent,
  setUserRating,
  toggleFavorite
} from "@/lib/storage";
import { GameCover } from "./GameCard";
import { PreviewVideo, useHoverPreview } from "./HoverPreview";
import {
  ExpandIcon,
  FlagIcon,
  HeartIcon,
  PlayIcon,
  ShareIcon,
  StarIcon,
  VolumeIcon
} from "./icons";

export default function Player({ game }: { game: Game }) {
  // Auto-start: game loads straight into the player (no double Play gate).
  const [started, setStarted] = useState(true);
  const [muted, setMuted] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reported, setReported] = useState(false);
  const [shared, setShared] = useState(false);
  const frameWrapRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef<number | null>(null);
  const preview = useHoverPreview(game);

  useEffect(() => {
    setFavorite(isFavorite(game.slug));
    setRating(getUserRating(game.slug));
    track("page_view", { slug: game.slug, page: "game" });
  }, [game.slug]);

  useEffect(() => {
    return () => {
      if (startedAtRef.current) {
        track("gameplay_stop", {
          slug: game.slug,
          durationSec: Math.round((Date.now() - startedAtRef.current) / 1000)
        });
      }
    };
  }, [game.slug]);

  useEffect(() => {
    if (!started) preview.hoverProps.onMouseEnter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, game.slug]);

  function start() {
    preview.hoverProps.onMouseLeave();
    if (!game.buildPath) return;
    setStarted(true);
    requestAnimationFrame(() => {
      frameWrapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    startedAtRef.current = Date.now();
    pushRecent(game.slug);
    track("play_start", { slug: game.slug });
    track("gameplay_start", { slug: game.slug });
  }

  function fullscreen() {
    const el = frameWrapRef.current;
    if (!el) return;
    track("fullscreen", { slug: game.slug });
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void el.requestFullscreen?.();
    }
  }

  function onFavorite() {
    const now = toggleFavorite(game.slug);
    setFavorite(now);
    track("favorite", { slug: game.slug, value: now });
  }

  function onRate(stars: number) {
    setRating(stars);
    setUserRating(game.slug, stars);
    track("rating", { slug: game.slug, stars });
  }

  async function onShare() {
    track("share", { slug: game.slug });
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${game.title} - KhelDuniya`, text: game.shortDescription, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch {
      // User cancelled the share sheet; nothing to do.
    }
  }

  function onReport() {
    setReported(true);
    track("report", { slug: game.slug });
  }

  const controlClass =
    "flex min-h-[40px] items-center gap-2 rounded-lg bg-[#23232b] px-3.5 py-2 text-sm font-semibold text-white ring-1 ring-white/[0.08] transition hover:bg-[#2a2a33]";

  return (
    <div>
      <div
        ref={frameWrapRef}
        className="relative overflow-hidden rounded-lg bg-black ring-1 ring-white/10"
      >
          <div
            className={
              game.orientation === "landscape"
                ? // Tall enough on phones that controls + win/Next panel stay
                  // on screen (16/9 was ~219px tall and clipped them).
                  "relative mx-auto h-[min(78dvh,640px)] w-full max-w-[900px]"
                : "relative mx-auto h-[min(86dvh,780px)] w-full max-w-[520px]"
            }
          >
            {started && game.buildPath ? (
              <iframe
                src={game.buildPath}
                title={`${game.title} - play free on KhelDuniya`}
                className="absolute inset-0 h-full w-full border-0"
                sandbox="allow-scripts allow-same-origin allow-pointer-lock"
                allow="fullscreen; autoplay"
                loading="lazy"
              />
            ) : (
              <>
                <div className="absolute inset-0">
                  <GameCover game={game} large hideBadges />
                </div>
                <PreviewVideo game={game} videoRef={preview.videoRef} active={preview.active} />
                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-0 flex flex-col items-center justify-start p-6 pt-[16%] text-center">
                  {game.buildPath ? (
                    <>
                      <p className="text-sm font-semibold text-white/80">{game.title}</p>
                      <button
                        onClick={start}
                        className="mt-5 flex items-center gap-2.5 rounded-lg bg-[#84e33d] py-3 pl-5 pr-8 text-lg font-bold text-[#14260a] transition hover:bg-[#95ef52] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        aria-label={`Play ${game.title}`}
                      >
                        <span className="flex items-center justify-center rounded-full bg-black/15 p-2">
                          <PlayIcon className="ml-0.5 h-5 w-5" />
                        </span>
                        Play Now
                      </button>
                      <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[13px] font-bold text-white/90">
                        <span className="chip">Free</span>
                        <span className="chip">No download</span>
                        <span className="chip">Plays in your browser</span>
                      </p>
                    </>
                  ) : (
                    <>
                      <span className="rounded-lg bg-[#23232b] px-4 py-2 text-sm font-bold text-white ring-1 ring-white/15">
                        Coming Soon
                      </span>
                      <p className="mt-5 max-w-md text-base font-semibold leading-relaxed text-white">
                        {game.title} is being prepared for KhelDuniya. The playable web build will
                        appear here soon - meanwhile, try one of our playable games below.
                      </p>
                    </>
                  )}
                </div>
              </>
            )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={fullscreen} className={controlClass}>
          <ExpandIcon className="h-4 w-4 text-white/60" /> Fullscreen
        </button>
        <button onClick={() => setMuted((m) => !m)} aria-pressed={muted} className={controlClass}>
          <VolumeIcon className="h-4 w-4 text-white/60" muted={muted} /> {muted ? "Unmute" : "Mute"}
        </button>
        <button
          onClick={onFavorite}
          aria-pressed={favorite}
          className={`flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold ring-1 transition ${
            favorite
              ? "bg-rose-600 text-white ring-rose-500/60"
              : "bg-[#23232b] text-white ring-white/[0.08] hover:bg-[#2a2a33]"
          }`}
        >
          <HeartIcon className="h-4 w-4" filled={favorite} />
          {favorite ? "Favorited" : "Favorite"}
        </button>
        <button onClick={onShare} className={controlClass}>
          <ShareIcon className="h-4 w-4 text-white/60" /> {shared ? "Link copied" : "Share"}
        </button>
        <button
          onClick={onReport}
          disabled={reported}
          className="ml-auto flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white/55 transition hover:bg-white/[0.07] hover:text-white disabled:opacity-70"
        >
          <FlagIcon className="h-4 w-4" /> {reported ? "Reported - thank you" : "Report"}
        </button>
      </div>

      <div className="panel mt-3 flex flex-wrap items-center gap-3 rounded-lg p-4">
        <span className="text-sm font-bold text-white">Rate this game</span>
        <div className="flex items-center gap-1" role="radiogroup" aria-label={`Rate ${game.title}`}>
          {[1, 2, 3, 4, 5].map((stars) => {
            const active = (hoverRating || rating) >= stars;
            return (
              <button
                key={stars}
                role="radio"
                aria-checked={rating === stars}
                aria-label={`${stars} star${stars > 1 ? "s" : ""}`}
                onClick={() => onRate(stars)}
                onMouseEnter={() => setHoverRating(stars)}
                onMouseLeave={() => setHoverRating(0)}
                className={`rounded p-1 transition ${active ? "text-amber-400" : "text-white/35 hover:text-amber-300"}`}
              >
                <StarIcon className="h-6 w-6" filled={active} />
              </button>
            );
          })}
        </div>
        <span className="text-sm text-muted">
          {rating > 0 ? `You rated it ${rating}/5. ` : ""}
          Community rating {game.rating.toFixed(1)}/5 from {game.ratingCount.toLocaleString()} players.
        </span>
      </div>
    </div>
  );
}
