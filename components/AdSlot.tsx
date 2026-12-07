"use client";

import { useEffect, useRef } from "react";

interface AdSlotProps {
  slot?: string;
  format?: "auto" | "fluid" | "rectangle";
  layout?: string;
  minHeight?: number;
  label?: string;
}

const ADSENSE_CLIENT = "ca-pub-3875311247701868";

/**
 * Renders a CLS-safe Google AdSense unit when an approved ad slot ID is configured.
 * Returns null before slot IDs are set so unapproved/review pages never show empty boxes.
 */
export default function AdSlot({
  slot,
  format = "auto",
  layout,
  minHeight = 100,
  label = "Advertisement",
}: AdSlotProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!slot || pushedRef.current) return;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Ignore AdSense initialization errors if blocked by ad-blocker
    }
  }, [slot]);

  if (!slot) return null;

  return (
    <aside
      aria-label={label}
      style={{
        margin: "24px 0",
        minHeight: `${minHeight}px`,
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          fontSize: "10px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          opacity: 0.45,
          marginBottom: "6px",
        }}
      >
        {label}
      </div>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
        {...(layout ? { "data-ad-layout": layout } : {})}
      />
    </aside>
  );
}
