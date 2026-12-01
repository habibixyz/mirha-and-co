"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "mirha_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  function handleChoice(value: "accepted" | "essential") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-2xl border border-black/10 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#181615]/95"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#4a4340] dark:text-[#c8c2ba]">
          We use essential cookies for login &amp; currency preferences and privacy-friendly analytics to improve our skincare tools. Read our{" "}
          <Link href="/privacy" className="font-semibold text-[#fc2779] underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="rounded-xl border border-black/15 px-3 py-2 text-xs font-semibold text-[#2b2826] transition hover:bg-black/5 dark:border-white/15 dark:text-[#f7f5f2] dark:hover:bg-white/10"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="rounded-xl bg-[#fc2779] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#e01a69]"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
