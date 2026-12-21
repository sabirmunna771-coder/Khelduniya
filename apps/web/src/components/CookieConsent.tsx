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
    <div className="animate-pop glass fixed inset-x-3 bottom-24 z-50 mx-auto max-w-2xl rounded-[1.6rem] p-5 sm:inset-x-5 lg:bottom-5" role="dialog" aria-label="Cookie consent">
      <p className="text-sm leading-relaxed text-white">
        We use cookies to remember your favorites, recently played games and to measure which games
        players love. Read our{" "}
        <Link href="/cookies" className="font-semibold text-cyan2 underline">cookie policy</Link> and{" "}
        <Link href="/privacy" className="font-semibold text-cyan2 underline">privacy policy</Link>.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          onClick={() => choose("accepted")}
          className="btn-gold rounded-full px-6 py-2.5 font-heading text-sm font-black"
        >
          Accept
        </button>
        <button
          onClick={() => choose("declined")}
          className="rounded-full bg-white/[0.08] px-6 py-2.5 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-white/[0.16]"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
