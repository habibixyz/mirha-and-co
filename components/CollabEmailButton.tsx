"use client";

import React, { useState } from "react";

interface CollabEmailButtonProps {
  subject: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
}

const COLLAB_EMAIL = "mirhalabs@gmail.com";

export function CollabEmailButton({
  subject,
  label,
  className,
  style,
}: CollabEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    COLLAB_EMAIL
  )}&su=${encodeURIComponent(subject)}`;

  const handleClick = () => {
    try {
      navigator.clipboard?.writeText(COLLAB_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <a
      href={gmailComposeUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
      style={style}
      title={`Email ${COLLAB_EMAIL}`}
    >
      {copied ? `Opening Email (${COLLAB_EMAIL} copied)` : label}
    </a>
  );
}
