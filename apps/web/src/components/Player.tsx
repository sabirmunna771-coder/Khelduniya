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

  const controlClass =
    "flex min-h-[44px] items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm font-bold text-white ring-1 ring-white/10 backdrop-blur transition hover:bg-white/[0.13] hover:ring-cyan2/50 active:scale-95";

  return (
    <div>
      <div className="rounded-[2rem] bg-gradient-to-br from-violet2 via-cyan2/70 to-gold/80 p-[1.5px] shadow-[0_30px_80px_rgba(6,182,212,0.28)]">
        <div
          ref={frameWrapRef}
          className="relative overflow-hidden rounded-[calc(2rem-1.5px)] bg-black"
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
                  <GameCover game={game} large hideBadges />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#040f27f0] via-[#040f277a] to-violet-950/40" />
                <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 52%, rgba(4,15,39,0.42), transparent 46%)" }} />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  {game.buildPath ? (
                    <>
                      <p className="chip text-cyan-100">{game.title}</p>
                      <button
                        onClick={start}
                        className="btn-gold animate-pulse-ring group mt-5 flex items-center gap-3 rounded-full py-4 pl-6 pr-10 font-heading text-2xl font-black focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/60"
                        aria-label={`Play ${game.title}`}
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3a2400] text-gold transition group-hover:scale-110">
                          <PlayIcon className="ml-0.5 h-6 w-6" />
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
                      <span className="btn-gold rounded-full px-5 py-2 font-heading text-sm font-black uppercase tracking-widest">
                        Coming Soon
                      </span>
                      <p className="mt-5 max-w-md text-base font-semibold leading-relaxed text-white drop-shadow">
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
      </div>

      <div className="glass-soft mt-3.5 flex flex-wrap items-center gap-2 rounded-[1.6rem] p-2">
        <button onClick={fullscreen} className={controlClass}>
          <ExpandIcon className="h-4 w-4 text-cyan-300" /> Fullscreen
        </button>
        <button onClick={() => setMuted((m) => !m)} aria-pressed={muted} className={controlClass}>
          <VolumeIcon className="h-4 w-4 text-cyan-300" muted={muted} /> {muted ? "Unmute" : "Mute"}
        </button>
        <button
          onClick={onFavorite}
          aria-pressed={favorite}
          className={`flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 backdrop-blur transition active:scale-95 ${
            favorite
              ? "bg-gradient-to-r from-rose-500 to-coral text-white shadow-[0_10px_28px_rgba(255,90,78,0.45)] ring-rose-300/60"
              : "bg-white/[0.06] text-white ring-white/10 hover:bg-white/[0.13] hover:ring-rose-400/50"
          }`}
        >
          <HeartIcon className="h-4 w-4" filled={favorite} />
          {favorite ? "Favorited" : "Favorite"}
        </button>
        <button onClick={onShare} className={controlClass}>
          <ShareIcon className="h-4 w-4 text-cyan-300" /> {shared ? "Link copied" : "Share"}
        </button>
        <button
          onClick={onReport}
          disabled={reported}
          className="ml-auto flex min-h-[44px] items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold text-muted transition hover:bg-white/10 hover:text-white disabled:opacity-70"
        >
          <FlagIcon className="h-4 w-4" /> {reported ? "Reported - thank you" : "Report"}
        </button>
      </div>

      <div className="glass-soft mt-3.5 flex flex-wrap items-center gap-3 rounded-[1.6rem] p-4 sm:p-5">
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
                className={`rounded-full p-1.5 transition duration-150 hover:scale-125 active:scale-95 ${active ? "text-gold drop-shadow-[0_0_10px_rgba(255,184,28,0.7)]" : "text-muted"}`}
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
