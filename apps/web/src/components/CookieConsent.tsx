"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "kd_cookie_consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setVisible(true);
  }, []);

  if (!visible) return null;

  function choose(value: "accepted" | "declined") {
    localStorage.setItem(KEY, value);
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl bg-surface2 p-4 shadow-card ring-1 ring-white/15 sm:inset-x-5" role="dialog" aria-label="Cookie consent">
      <p className="text-sm leading-relaxed text-white">
        We use cookies to remember your favorites, recently played games and to measure which games
        players love. Read our{" "}
        <Link href="/cookies" className="font-semibold text-cyan2 underline">cookie policy</Link> and{" "}
        <Link href="/privacy" className="font-semibold text-cyan2 underline">privacy policy</Link>.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          onClick={() => choose("accepted")}
          className="rounded-full bg-gradient-to-r from-violet2 to-cyan2 px-5 py-2 text-sm font-extrabold text-white transition hover:brightness-110"
        >
          Accept
        </button>
        <button
          onClick={() => choose("declined")}
          className="rounded-full bg-white/10 px-5 py-2 text-sm font-bold text-white transition hover:bg-white/20"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
