import React from "react";

/**
 * Lightweight, zero-JS editorial beauty line-art SVG watermark layer.
 * Renders subtle serum dropper, botanical leaf, hydration drop, and cream jar
 * outlines in the background without hurting performance or readability.
 */
export default function BeautyAmbientBg() {
  return (
    <div
      className="mirha-ambient-bg"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
        overflow: "hidden",
      }}
    >
      {/* Top-right: Minimalist Serum Dropper */}
      <svg
        className="mirha-bg-motif mirha-motif-1"
        width="145"
        height="145"
        style={{ position: "absolute", top: "9%", right: "4%", opacity: 0.07 }}
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M52 18h16v12H52z" />
        <path d="M55 18v-5a5 5 0 0 1 10 0v5" />
        <path d="M46 36c0-3 3-6 6-6h16c3 0 6 3 6 6v50c0 8-6 14-14 14s-14-6-14-14V36z" />
        <path d="M60 44v34" opacity="0.55" />
        <path d="M54 54h12" opacity="0.55" />
      </svg>

      {/* Mid-left: Botanical Leaf Sprig */}
      <svg
        className="mirha-bg-motif mirha-motif-2"
        width="135"
        height="135"
        style={{ position: "absolute", top: "46%", left: "3%", opacity: 0.07 }}
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M26 98C36 74 58 46 92 24" />
        <path d="M45 72c-12-2-20-12-18-24 12 2 20 12 18 24z" />
        <path d="M62 54c12 2 22-6 22-18-12-2-22 6-22 18z" />
        <path d="M74 42c-10-4-16-14-12-24 10 4 16 14 12 24z" />
      </svg>

      {/* Mid-right: Hydration Droplet */}
      <svg
        className="mirha-bg-motif mirha-motif-3"
        width="125"
        height="125"
        style={{ position: "absolute", top: "68%", right: "5%", opacity: 0.07 }}
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M60 18C60 18 30 56 30 76a30 30 0 0 0 60 0C90 56 60 18 60 18z" />
        <path d="M46 78a14 14 0 0 0 12 12" opacity="0.6" />
      </svg>

      {/* Bottom-left: Minimalist Cream Jar */}
      <svg
        className="mirha-bg-motif mirha-motif-4"
        width="130"
        height="130"
        style={{ position: "absolute", bottom: "7%", left: "6%", opacity: 0.07 }}
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="28" y="34" width="64" height="14" rx="4" />
        <path d="M32 48h56v36c0 8-7 14-16 14H48c-9 0-16-6-16-14V48z" />
        <path d="M44 66h32" opacity="0.55" />
      </svg>
    </div>
  );
}
