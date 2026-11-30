"use client";

import { useState } from "react";
import { submitLeadAction } from "@/app/(saas)/actions";

export default function FooterCollabForm() {
  const [brandName, setBrandName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!brandName.trim() || !email.trim()) {
      setErrorMsg("Please enter your brand name and email.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await submitLeadAction(
        email.trim(),
        "collab",
        JSON.stringify({
          brandName: brandName.trim(),
          contactName: brandName.trim(),
          productUrl: note.trim() || "Submitted via Footer Collab Form",
          actives: "Footer Quick Collab Form",
        })
      );

      if (res && "error" in res) {
        setStatus("error");
        setErrorMsg(res.error || "Could not send. Try again.");
      } else {
        setStatus("success");
        setBrandName("");
        setEmail("");
        setNote("");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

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
          fontSize: "0.65rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#fc2779",
          fontWeight: 700,
          marginBottom: "0.35rem",
        }}
      >
        Brand Collaborations
      </p>
      <p
        style={{
          fontSize: "0.78rem",
          color: "rgba(255,255,255,0.68)",
          lineHeight: 1.5,
          marginBottom: "0.85rem",
        }}
      >
        Want your brand featured in our guides or tools? Drop your details below.
      </p>

      {status === "success" ? (
        <div
          style={{
            background: "rgba(16, 185, 129, 0.12)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
            borderRadius: "10px",
            padding: "0.85rem",
            fontSize: "0.78rem",
            color: "#a7f3d0",
            lineHeight: 1.5,
          }}
        >
          Thanks! Your collab inquiry has been sent — we&apos;ll reply within 2–3 business days.
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
          <input
            type="text"
            placeholder="Brand / Company Name *"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            required
            className="text-base sm:text-xs"
            style={{
              width: "100%",
              padding: "0.55rem 0.75rem",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(0,0,0,0.35)",
              color: "#ffffff",
              outline: "none",
            }}
          />
          <input
            type="email"
            placeholder="Work Email *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="text-base sm:text-xs"
            style={{
              width: "100%",
              padding: "0.55rem 0.75rem",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(0,0,0,0.35)",
              color: "#ffffff",
              outline: "none",
            }}
          />
          <input
            type="text"
            placeholder="Product link or campaign note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="text-base sm:text-xs"
            style={{
              width: "100%",
              padding: "0.55rem 0.75rem",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(0,0,0,0.35)",
              color: "#ffffff",
              outline: "none",
            }}
          />
          {status === "error" && errorMsg && (
            <p style={{ fontSize: "0.72rem", color: "#fda4af", margin: 0 }}>{errorMsg}</p>
          )}
          <button
            type="submit"
            disabled={status === "loading"}
            style={{
              marginTop: "0.15rem",
              width: "100%",
              padding: "0.6rem 0.9rem",
              borderRadius: "8px",
              border: "none",
              background: "#fc2779",
              color: "#ffffff",
              fontSize: "0.78rem",
              fontWeight: 700,
              cursor: status === "loading" ? "wait" : "pointer",
              opacity: status === "loading" ? 0.75 : 1,
            }}
          >
            {status === "loading" ? "Sending..." : "Send Collab Inquiry →"}
          </button>
        </form>
      )}
    </div>
  );
}
