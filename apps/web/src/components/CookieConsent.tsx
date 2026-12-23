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
    <div className="panel fixed inset-x-3 bottom-20 z-50 mx-auto max-w-2xl rounded-lg p-3 sm:inset-x-5 lg:bottom-5" role="dialog" aria-label="Cookie consent">
      <p className="text-xs leading-relaxed text-white">
        We use cookies to remember your favorites, recently played games and to measure which games
        players love. Read our{" "}
        <Link href="/cookies" className="font-semibold text-violet-300 underline hover:text-violet-200">cookie policy</Link> and{" "}
        <Link href="/privacy" className="font-semibold text-violet-300 underline hover:text-violet-200">privacy policy</Link>.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          onClick={() => choose("accepted")}
          className="btn-primary rounded-lg px-4 py-2 text-sm font-semibold"
        >
          Accept
        </button>
        <button
          onClick={() => choose("declined")}
          className="btn-secondary rounded-lg px-4 py-2 text-sm font-semibold"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
