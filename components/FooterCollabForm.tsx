"use client";

import Link from "next/link";
import { CollabEmailButton } from "@/components/CollabEmailButton";

export default function FooterCollabForm() {
  return (
    <div
      style={{
        background: "rgba(255, 255, 255, 0.04)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "14px",
        padding: "1.1rem",
      }}
    >
      <p
        style={{
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#fc2779",
          marginBottom: "0.45rem",
        }}
      >
        Brand Collaborations
      </p>
      <p
        style={{
          fontSize: "0.8rem",
          lineHeight: 1.55,
          color: "rgba(255, 255, 255, 0.72)",
          marginBottom: "0.85rem",
        }}
      >
        Feature your vetted D2C formulation in our skincare guides, routine picks, or B2B widget.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <CollabEmailButton
          subject="Brand Collaboration Inquiry — Mirha & Co."
          label="Email mirhalabs@gmail.com →"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#fc2779",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "0.76rem",
            padding: "0.55rem 0.9rem",
            borderRadius: "9px",
            textDecoration: "none",
          }}
        />
        <Link
          href="/collab"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            color: "#f7f5f2",
            fontWeight: 600,
            fontSize: "0.74rem",
            padding: "0.45rem 0.8rem",
            borderRadius: "9px",
            textDecoration: "none",
          }}
        >
          View Rate Card &amp; Media Kit
        </Link>
      </div>
    </div>
  );
}
