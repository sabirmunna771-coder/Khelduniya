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
    "nav-pill flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-b from-white/[0.16] to-white/[0.05] px-4 py-2 text-sm font-extrabold text-white ring-1 ring-white/15 backdrop-blur hover:ring-cyan2/60";

  return (
    <div>
      <div className="player-slab relative rounded-[2.2rem] bg-gradient-to-br from-violet-400 via-cyan2 to-gold p-[3px]">
        <span className="pointer-events-none absolute inset-x-10 top-0 z-10 h-[4px] rounded-full bg-gradient-to-r from-transparent via-white/90 to-transparent" aria-hidden="true" />
        <div
          ref={frameWrapRef}
          className="player-bezel relative overflow-hidden rounded-[calc(2.2rem-3px)] bg-black"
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
                        className="btn-gold animate-pulse-ring group mt-6 flex items-center gap-3.5 rounded-full py-4 pl-6 pr-11 font-heading text-2xl font-black focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/60 sm:py-5 sm:text-[1.7rem]"
                        aria-label={`Play ${game.title}`}
                      >
                        <span className="flex items-center justify-center rounded-full bg-gradient-to-b from-[#5a3d05] to-[#3a2400] p-3 text-gold shadow-[0_5px_0_rgba(20,12,0,0.9),inset_0_2px_0_rgba(255,214,102,0.55)] ring-1 ring-amber-200/40 transition group-hover:scale-110">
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

      <div className="glass-soft mt-5 flex flex-wrap items-center gap-2.5 rounded-[1.8rem] p-2.5">
        <button onClick={fullscreen} className={controlClass}>
          <ExpandIcon className="h-4 w-4 text-cyan-300" /> Fullscreen
        </button>
        <button onClick={() => setMuted((m) => !m)} aria-pressed={muted} className={controlClass}>
          <VolumeIcon className="h-4 w-4 text-cyan-300" muted={muted} /> {muted ? "Unmute" : "Mute"}
        </button>
        <button
          onClick={onFavorite}
          aria-pressed={favorite}
          className={`flex min-h-[46px] items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold ring-1 backdrop-blur transition ${
            favorite
              ? "bg-gradient-to-b from-rose-400 to-coral text-white shadow-[0_6px_0_rgba(120,20,20,0.95),0_18px_36px_rgba(255,90,78,0.5),inset_0_2px_0_rgba(255,255,255,0.6)] ring-rose-200/70 [text-shadow:0_2px_0_rgba(90,10,10,0.5)]"
              : "nav-pill bg-gradient-to-b from-white/[0.16] to-white/[0.05] text-white ring-white/15 hover:ring-rose-400/60"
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

      <div className="glass-soft mt-5 flex flex-wrap items-center gap-3 rounded-[1.8rem] p-4 sm:p-5">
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
                className={`rounded-full p-1.5 transition duration-150 hover:scale-125 hover:-rotate-6 active:scale-95 ${active ? "text-gold drop-shadow-[0_3px_0_rgba(122,77,8,0.9)] drop-shadow-[0_0_12px_rgba(255,184,28,0.75)]" : "text-muted drop-shadow-[0_2px_0_rgba(2,8,26,0.8)]"}`}
              >
                <StarIcon className="h-7 w-7" filled={active} />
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
