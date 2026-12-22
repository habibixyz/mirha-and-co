"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const DISMISS_KEY = "mirha_pwa_prompt_dismissed_at";

export default function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Register lightweight service worker for PWA installability
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // Do not show if already running as installed standalone app
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as { standalone?: boolean }).standalone === true;
    if (isStandalone) return;

    // Respect 7-day dismissal cooldown
    try {
      const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || "0");
      if (dismissedAt && Date.now() - dismissedAt < 7 * 24 * 60 * 60 * 1000) {
        return;
      }
    } catch {
      // ignore storage errors
    }

    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setVisible(true);
    };

    const onAppInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  if (!visible || !deferredPrompt) return null;

  const handleInstall = async () => {
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setVisible(false);
      }
      setDeferredPrompt(null);
    } catch {
      setVisible(false);
    }
  };

  const handleDismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "18px",
        left: "16px",
        zIndex: 9990,
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 10px 8px 12px",
        borderRadius: "999px",
        background: "#1a1714",
        color: "#ffffff",
        border: "1px solid rgba(252, 39, 121, 0.45)",
        boxShadow: "0 10px 28px rgba(0, 0, 0, 0.28)",
        fontSize: "12.5px",
        fontWeight: 600,
      }}
    >
      <button
        type="button"
        onClick={handleInstall}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          background: "transparent",
          border: "none",
          color: "#ffffff",
          cursor: "pointer",
          fontSize: "12.5px",
          fontWeight: 600,
          padding: 0,
        }}
      >
        <Download size={14} color="#fc2779" />
        Install Mirha App
      </button>
      <button
        type="button"
        aria-label="Dismiss install prompt"
        onClick={handleDismiss}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255,255,255,0.1)",
          border: "none",
          borderRadius: "999px",
          width: "22px",
          height: "22px",
          color: "#d6cbc2",
          cursor: "pointer",
          padding: 0,
        }}
      >
        <X size={12} />
      </button>
    </div>
  );
}
