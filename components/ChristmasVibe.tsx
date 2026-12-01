"use client";

/**
 * Isolated Christmas / Holiday overlay for Mirha & Co.
 * Set CHRISTMAS_ENABLED = false (or remove imports) to revert cleanly after the holidays.
 */
export const CHRISTMAS_ENABLED = true;

export function SantaLogoWordmark() {
  if (!CHRISTMAS_ENABLED) {
    return <>MIRHA &amp; CO.</>;
  }

  return (
    <span className="relative inline-flex items-baseline">
      <span className="relative inline-block">
        <svg
          aria-hidden="true"
          viewBox="0 0 36 28"
          className="pointer-events-none absolute -left-2.5 -top-3.5 h-5 w-6 -rotate-12 drop-shadow-xs sm:-left-3 sm:-top-4 sm:h-6 sm:w-7"
        >
          {/* Red hat body */}
          <path
            d="M5 20 C6 9, 17 3, 28 7 C24 12, 23 16, 24 20 Z"
            fill="#d92b3a"
          />
          {/* Subtle shading */}
          <path
            d="M15 7 C20 5.5, 25 6.5, 28 7 C24 11, 23 15, 23 19 C19 15, 17 11, 15 7 Z"
            fill="#b71c2b"
            opacity="0.45"
          />
          {/* White fluffy brim with crisp outline for light mode */}
          <rect x="2.5" y="18.5" width="24" height="5.5" rx="2.75" fill="#ffffff" stroke="#1c1917" strokeWidth="1.15" />
          {/* White pom-pom with crisp outline for light mode */}
          <circle cx="29.5" cy="8" r="3.4" fill="#ffffff" stroke="#1c1917" strokeWidth="1.15" />
        </svg>
        M
      </span>
      IRHA &amp; CO.
    </span>
  );
}

const FLAKES = [
  { left: "6%", delay: "0s", duration: "13s", size: 5, opacity: 0.45 },
  { left: "14%", delay: "-4s", duration: "16s", size: 4, opacity: 0.35 },
  { left: "23%", delay: "-8s", duration: "14s", size: 6, opacity: 0.4 },
  { left: "32%", delay: "-2s", duration: "18s", size: 4, opacity: 0.3 },
  { left: "41%", delay: "-10s", duration: "15s", size: 5, opacity: 0.4 },
  { left: "52%", delay: "-5s", duration: "17s", size: 4, opacity: 0.32 },
  { left: "61%", delay: "-12s", duration: "14s", size: 6, opacity: 0.42 },
  { left: "70%", delay: "-3s", duration: "19s", size: 4, opacity: 0.3 },
  { left: "79%", delay: "-9s", duration: "15s", size: 5, opacity: 0.38 },
  { left: "88%", delay: "-6s", duration: "16s", size: 4, opacity: 0.35 },
  { left: "94%", delay: "-1s", duration: "14s", size: 5, opacity: 0.4 },
];

export function ChristmasSnowfall() {
  if (!CHRISTMAS_ENABLED) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <style>{`
        @keyframes mirhaSnowFall {
          0% {
            transform: translate3d(0, -16px, 0);
          }
          50% {
            transform: translate3d(14px, 50vh, 0);
          }
          100% {
            transform: translate3d(-10px, 102vh, 0);
          }
        }
        .mirha-flake {
          position: absolute;
          top: -12px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(130, 170, 215, 0.78) 0%, rgba(160, 195, 232, 0.25) 75%, transparent 100%);
          box-shadow: 0 0 5px rgba(130, 170, 215, 0.35);
          animation: mirhaSnowFall linear infinite;
          will-change: transform;
        }
        html.dark .mirha-flake,
        .dark .mirha-flake {
          background: radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.2) 70%, transparent 100%);
          box-shadow: 0 0 6px rgba(255, 255, 255, 0.35);
        }
        @media (prefers-reduced-motion: reduce) {
          .mirha-flake {
            display: none;
          }
        }
      `}</style>
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="mirha-flake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
    </div>
  );
}
