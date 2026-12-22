import React from "react";

interface MirhaLogoMarkProps {
  size?: number;
  className?: string;
}

export default function MirhaLogoMark({ size = 28, className = "" }: MirhaLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* Warm Ivory Medallion */}
      <circle cx="60" cy="60" r="57" fill="#FDF6F0" stroke="#B57763" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="52.5" stroke="#C9927F" strokeWidth="1" />

      {/* Serif M */}
      <text
        x="24"
        y="65"
        fill="#141210"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="44"
        fontWeight="600"
      >
        M
      </text>

      {/* Serif C */}
      <text
        x="66"
        y="74"
        fill="#141210"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="42"
        fontWeight="600"
      >
        C
      </text>

      {/* Interlocking Rose-Copper Ampersand */}
      <text
        x="48"
        y="79"
        fill="#BF8470"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="26"
        fontStyle="italic"
        fontWeight="500"
      >
        &amp;
      </text>

      {/* Subtle Wordmark */}
      <text
        x="60"
        y="96"
        textAnchor="middle"
        fill="#1A1714"
        fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="2.2"
      >
        MIRHA &amp; CO.
      </text>
    </svg>
  );
}
