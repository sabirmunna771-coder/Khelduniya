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
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reported, setReported] = useState(false);
  const [shared, setShared] = useState(false);
  const frameWrapRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef<number | null>(null);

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

  function start() {
    if (!game.buildPath) return;
    setStarted(true);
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

  return (
    <div>
      <div
        ref={frameWrapRef}
        className="relative overflow-hidden rounded-3xl bg-black shadow-card ring-1 ring-white/15"
      >
        <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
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
                <GameCover game={game} large />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/45 p-6 text-center">
                {game.buildPath ? (
                  <>
                    <button
                      onClick={start}
                      className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-violet2 to-cyan2 py-3.5 pl-5 pr-8 font-heading text-xl font-extrabold text-white shadow-glow transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan2/60"
                      aria-label={`Play ${game.title}`}
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-violet2 transition group-hover:scale-105">
                        <PlayIcon className="ml-0.5 h-6 w-6" />
                      </span>
                      Play Now
                    </button>
                    <p className="mt-3 text-sm font-semibold text-white/90">
                      Free - No download - Plays in your browser
                    </p>
                  </>
                ) : (
                  <>
                    <span className="rounded-full bg-gold px-4 py-1.5 font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
                      Coming Soon
                    </span>
                    <p className="mt-4 max-w-md text-base font-semibold leading-relaxed text-white">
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
        <button
          onClick={fullscreen}
          className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-bold text-white ring-1 ring-white/10 transition hover:bg-surface2"
        >
          <ExpandIcon className="h-4 w-4" /> Fullscreen
        </button>
        <button
          onClick={() => setMuted((m) => !m)}
          aria-pressed={muted}
          className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-bold text-white ring-1 ring-white/10 transition hover:bg-surface2"
        >
          <VolumeIcon className="h-4 w-4" muted={muted} /> {muted ? "Unmute" : "Mute"}
        </button>
        <button
          onClick={onFavorite}
          aria-pressed={favorite}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${
            favorite
              ? "bg-coral text-white ring-coral"
              : "bg-surface text-white ring-white/10 hover:bg-surface2"
          }`}
        >
          <HeartIcon className="h-4 w-4" filled={favorite} />
          {favorite ? "Favorited" : "Favorite"}
        </button>
        <button
          onClick={onShare}
          className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-bold text-white ring-1 ring-white/10 transition hover:bg-surface2"
        >
          <ShareIcon className="h-4 w-4" /> {shared ? "Link copied" : "Share"}
        </button>
        <button
          onClick={onReport}
          disabled={reported}
          className="ml-auto flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-muted transition hover:bg-white/10 hover:text-white disabled:opacity-70"
        >
          <FlagIcon className="h-4 w-4" /> {reported ? "Reported - thank you" : "Report"}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-surface p-4 ring-1 ring-white/10">
        <span className="font-heading text-sm font-extrabold text-white">Rate this game</span>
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
                className={`rounded-full p-1 transition hover:scale-110 ${active ? "text-gold" : "text-muted"}`}
              >
                <StarIcon className="h-6 w-6" filled={active} />
              </button>
            );
          })}
        </div>
        <span className="text-sm text-muted">
          {rating > 0
            ? `You rated it ${rating}/5. `
            : ""}
          Community rating {game.rating.toFixed(1)}/5 from {game.ratingCount.toLocaleString()} players.
        </span>
      </div>
    </div>
  );
}
