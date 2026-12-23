"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Camera,
  Upload,
  Loader2,
  RotateCcw,
  Download,
  Share2,
  ArrowUpRight,
  AlertTriangle,
  Plus,
  X,
} from "lucide-react";
import { updateUserBlacklist } from "@/app/(saas)/actions";

interface ClimateContext {
  city: string;
  tempC: number;
  humidity: number;
  ppm: number;
  waterCategory: string;
}

interface ScoreDeltas {
  barrier: number;
  acne: number;
  redness: number;
  oiliness: number;
}

interface PreviousScan {
  barrierScore: number;
  acneScore: number;
  rednessScore: number;
  oilinessScore: number;
  createdAt: string;
}

interface AnalysisReport {
  barrierScore: number;
  acneScore: number;
  rednessScore: number;
  oilinessScore: number;
  skinTypeLabel?: string;
  headline?: string;
  summary: string;
  concerns: string[];
  routineAdjustments: string[];
  amPlan?: string[];
  pmPlan?: string[];
  agentWelcomeMessage: string;
  climateContext?: ClimateContext;
}

interface MatchedProduct {
  asin: string;
  name: string;
  brand: string;
  price?: number | null;
  discount?: string | null;
  imageUrl?: string | null;
  reviewUrl?: string | null;
  rating?: number | null;
  category?: string | null;
}

interface InitialReportData {
  report: AnalysisReport;
  climateContext: ClimateContext | null;
  deltas: ScoreDeltas | null;
  flaggedSensitivities: string[];
  recommendedProducts: MatchedProduct[];
  createdAt: string;
}

interface FreeAnalysisToolClientProps {
  isLoggedIn?: boolean;
  isAdmin?: boolean;
  userName?: string;
  previousScan?: PreviousScan | null;
  initialReportData?: InitialReportData | null;
  nextAvailableAt?: string | null;
  initialBlacklist?: string[];
}

const CITY_PRESETS = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "London",
  "New York",
  "Dubai",
  "Los Angeles",
  "Paris",
  "Vancouver",
  "Melbourne",
  "Perth",
  "Austin",
  "Seattle",
  "Boston",
  "Miami",
];

const SCAN_STAGES = [
  "CHECKING EXPOSURE & FOCUS",
  "READING BARRIER & TONE",
  "SYNCING CITY CLIMATE & WATER",
  "COMPOSING 7-DAY PROTOCOL",
];

function toneColor(score: number): string {
  if (score >= 85) return "#1d9f6f";
  if (score >= 70) return "#c7a268";
  if (score >= 50) return "#d97736";
  return "#e11d64";
}

function toneWord(score: number): string {
  if (score >= 85) return "Optimal";
  if (score >= 70) return "Balanced";
  if (score >= 50) return "Moderate";
  return "Stressed";
}

function formatUnlockDate(iso: string | null | undefined): string {
  if (!iso) return "7 days";
  try {
    return new Date(iso).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "7 days";
  }
}

export default function FreeAnalysisToolClient({
  isLoggedIn = false,
  isAdmin = false,
  userName = "",
  previousScan = null,
  initialReportData = null,
  nextAvailableAt: initialNextAvailable = null,
  initialBlacklist = [],
}: FreeAnalysisToolClientProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>("Mumbai");
  const [customCity, setCustomCity] = useState<string>("");
  const [useCustomCity, setUseCustomCity] = useState(false);

  const [blacklist, setBlacklist] = useState<string[]>(initialBlacklist);
  const [showSensEditor, setShowSensEditor] = useState(false);
  const [newSensitivity, setNewSensitivity] = useState("");
  const [savingSens, setSavingSens] = useState(false);
  const [sensError, setSensError] = useState("");

  const [analyzing, setAnalyzing] = useState(false);
  const [scanStageIdx, setScanStageIdx] = useState(0);

  const [report, setReport] = useState<AnalysisReport | null>(
    isLoggedIn ? initialReportData?.report ?? null : null
  );
  const [climateContext, setClimateContext] = useState<ClimateContext | null>(
    isLoggedIn ? initialReportData?.climateContext ?? null : null
  );
  const [deltas, setDeltas] = useState<ScoreDeltas | null>(
    isLoggedIn ? initialReportData?.deltas ?? null : null
  );
  const [flaggedSensitivities, setFlaggedSensitivities] = useState<string[]>(
    isLoggedIn ? initialReportData?.flaggedSensitivities ?? [] : []
  );
  const [recommendedProducts, setRecommendedProducts] = useState<MatchedProduct[]>(
    isLoggedIn ? initialReportData?.recommendedProducts ?? [] : []
  );
  const [activeTab, setActiveTab] = useState<"am" | "pm" | "notes">(
    initialReportData?.report?.amPlan?.length ? "am" : "notes"
  );

  const [errorMsg, setErrorMsg] = useState("");
  const [photoQualityIssue, setPhotoQualityIssue] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState<string | null>(initialNextAvailable);
  const [isCameraActive, setIsCameraActive] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const activeCity = (useCustomCity ? customCity : selectedCity).trim();

  useEffect(() => {
    if (isCameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
    return () => {
      if (!isCameraActive && streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [isCameraActive]);

  useEffect(() => {
    if (!analyzing) {
      setScanStageIdx(0);
      return;
    }
    const timer = setInterval(() => {
      setScanStageIdx((prev) => (prev < SCAN_STAGES.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(timer);
  }, [analyzing]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg("Image must be under 10 MB.");
      setPhotoQualityIssue(true);
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setSelectedImage(event.target?.result as string);
      setErrorMsg("");
      setPhotoQualityIssue(false);
      setReport(null);
      setDeltas(null);
      setFlaggedSensitivities([]);
    };
    reader.readAsDataURL(file);
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsCameraActive(false);
  };

  const startCamera = async () => {
    const isMobile =
      typeof window !== "undefined" &&
      (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        window.matchMedia?.("(pointer: coarse)").matches);

    if (isMobile && cameraInputRef.current) {
      setErrorMsg("");
      setPhotoQualityIssue(false);
      cameraInputRef.current.click();
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      cameraInputRef.current?.click();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });
      streamRef.current = stream;
      setIsCameraActive(true);
      setErrorMsg("");
      setPhotoQualityIssue(false);
    } catch {
      setErrorMsg("Camera access unavailable. Upload a portrait instead.");
      setPhotoQualityIssue(false);
    }
  };

  const captureCameraPhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        setSelectedImage(canvas.toDataURL("image/jpeg", 0.9));
        stopCamera();
        setErrorMsg("");
        setPhotoQualityIssue(false);
      }
    }
  };

  const resetPhoto = () => {
    stopCamera();
    setSelectedImage(null);
    setReport(null);
    setErrorMsg("");
    setPhotoQualityIssue(false);
    setDeltas(null);
    setClimateContext(null);
    setFlaggedSensitivities([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  const handleAddSensitivity = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const cleaned = newSensitivity.trim();
    if (!cleaned || savingSens) return;
    if (blacklist.some((item) => item.toLowerCase() === cleaned.toLowerCase())) {
      setNewSensitivity("");
      return;
    }
    const next = [...blacklist, cleaned];
    setSavingSens(true);
    setSensError("");
    try {
      await updateUserBlacklist(next);
      setBlacklist(next);
      setNewSensitivity("");
    } catch {
      setSensError("Couldn't save right now. Try again.");
    } finally {
      setSavingSens(false);
    }
  };

  const handleRemoveSensitivity = async (target: string) => {
    if (savingSens) return;
    const next = blacklist.filter((item) => item !== target);
    setSavingSens(true);
    setSensError("");
    try {
      await updateUserBlacklist(next);
      setBlacklist(next);
    } catch {
      setSensError("Couldn't update right now. Try again.");
    } finally {
      setSavingSens(false);
    }
  };

  const handleRunAnalysis = async () => {
    if (!selectedImage) return;

    setAnalyzing(true);
    setErrorMsg("");
    setPhotoQualityIssue(false);

    try {
      const res = await fetch("/api/analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: selectedImage,
          city: activeCity || undefined,
        }),
      });

      const data = await res.json();

      if (res.status === 422 && data.photoQualityIssue) {
        setPhotoQualityIssue(true);
        setErrorMsg(
          data.message ||
            "Image clarity was insufficient. Your weekly scan was not used."
        );
        return;
      }

      if (res.status === 429) {
        if (data.nextAvailableAt) setCooldownUntil(data.nextAvailableAt);
        setErrorMsg(
          data.message ||
            "Your weekly scan has already been used. Next scan unlocks in 7 days."
        );
        return;
      }

      if (!res.ok) {
        setErrorMsg(data.error || data.message || "Unable to analyze photo right now.");
        return;
      }

      const detail: AnalysisReport = data.analysis?.detailedJson || data.analysis;
      const builtReport: AnalysisReport = {
        barrierScore: data.analysis?.barrierScore ?? detail?.barrierScore ?? 70,
        acneScore: data.analysis?.acneScore ?? detail?.acneScore ?? 70,
        rednessScore: data.analysis?.rednessScore ?? detail?.rednessScore ?? 70,
        oilinessScore: data.analysis?.oilinessScore ?? detail?.oilinessScore ?? 70,
        skinTypeLabel: detail?.skinTypeLabel || "Assessed Profile",
        headline: detail?.headline || "",
        summary: detail?.summary || "",
        concerns: Array.isArray(detail?.concerns) ? detail.concerns : [],
        routineAdjustments: Array.isArray(detail?.routineAdjustments)
          ? detail.routineAdjustments
          : [],
        amPlan: Array.isArray(detail?.amPlan) ? detail.amPlan : [],
        pmPlan: Array.isArray(detail?.pmPlan) ? detail.pmPlan : [],
        agentWelcomeMessage: detail?.agentWelcomeMessage || "",
        climateContext: data.climateContext || detail?.climateContext || undefined,
      };
      const builtClimate = data.climateContext || detail?.climateContext || null;
      const builtDeltas = data.deltas || null;
      const builtFlagged = Array.isArray(data.flaggedSensitivities) ? data.flaggedSensitivities : [];
      const builtProducts = Array.isArray(data.recommendedProducts) ? data.recommendedProducts : [];

      setReport(builtReport);
      setClimateContext(builtClimate);
      setDeltas(builtDeltas);
      setFlaggedSensitivities(builtFlagged);
      setRecommendedProducts(builtProducts);
      setActiveTab(detail?.amPlan?.length ? "am" : "notes");

      try {
        sessionStorage.setItem(
          "mirha_last_scan_result",
          JSON.stringify({
            report: builtReport,
            climateContext: builtClimate,
            deltas: builtDeltas,
            flaggedSensitivities: builtFlagged,
            recommendedProducts: builtProducts,
          })
        );
      } catch {
        // ignore storage errors
      }

      if (!isAdmin) {
        setCooldownUntil(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString());
      }

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    } catch {
      setErrorMsg("Network error while analyzing. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const displayScores = report
    ? {
        barrier: report.barrierScore,
        acne: report.acneScore,
        redness: report.rednessScore,
        oiliness: report.oilinessScore,
      }
    : previousScan
    ? {
        barrier: previousScan.barrierScore,
        acne: previousScan.acneScore,
        redness: previousScan.rednessScore,
        oiliness: previousScan.oilinessScore,
      }
    : null;

  const overallScore = displayScores
    ? Math.round(
        (displayScores.barrier +
          displayScores.acne +
          displayScores.redness +
          displayScores.oiliness) /
          4
      )
    : null;

  const overallDelta =
    deltas !== null
      ? Math.round((deltas.barrier + deltas.acne + deltas.redness + deltas.oiliness) / 4)
      : null;

  // Editorial minimalist shareable card (1080x1350 PNG, zero selfie included)
  const handleDownloadScoreCard = () => {
    if (!report || overallScore === null) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#0e0d0c";
    ctx.fillRect(0, 0, 1080, 1350);

    // Subtle hairline outer frame
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, 968, 1238);

    ctx.fillStyle = "#a39c95";
    ctx.font = "600 20px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("MIRHA & CO.  /  SKIN RECORD", 104, 136);

    ctx.textAlign = "right";
    ctx.fillText(new Date().toISOString().slice(0, 10), 976, 136);

    ctx.textAlign = "left";
    ctx.fillStyle = "#f5f1ec";
    ctx.font = "400 220px Georgia, serif";
    ctx.fillText(String(overallScore), 96, 405);

    ctx.fillStyle = "#8a837c";
    ctx.font = "400 44px Georgia, serif";
    ctx.fillText("/ 100", 390, 405);

    ctx.fillStyle = "#d9d2cb";
    ctx.font = "400 32px Georgia, serif";
    ctx.fillText(report.skinTypeLabel || "Skin Assessment", 104, 476);

    if (climateContext) {
      ctx.fillStyle = "#8a837c";
      ctx.font = "500 22px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(
        `${climateContext.city.toUpperCase()}  ·  ${climateContext.humidity}% RH  ·  ${climateContext.waterCategory.toUpperCase()} WATER`,
        104,
        524
      );
    }

    const rows = [
      { idx: "01", label: "Moisture Barrier", val: report.barrierScore, d: deltas?.barrier },
      { idx: "02", label: "Acne & Pores", val: report.acneScore, d: deltas?.acne },
      { idx: "03", label: "Redness & Calm", val: report.rednessScore, d: deltas?.redness },
      { idx: "04", label: "Oil Balance", val: report.oilinessScore, d: deltas?.oiliness },
    ];

    let y = 650;
    rows.forEach((r) => {
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(104, y - 52);
      ctx.lineTo(976, y - 52);
      ctx.stroke();

      ctx.fillStyle = "#7a746d";
      ctx.font = "600 20px monospace";
      ctx.fillText(r.idx, 104, y);

      ctx.fillStyle = "#f5f1ec";
      ctx.font = "400 34px Georgia, serif";
      ctx.fillText(r.label, 168, y);

      // Hairline bar
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(540, y - 14, 290, 4);
      ctx.fillStyle = toneColor(r.val);
      ctx.fillRect(540, y - 14, (290 * r.val) / 100, 4);

      ctx.textAlign = "right";
      ctx.fillStyle = "#f5f1ec";
      ctx.font = "600 32px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText(String(r.val), 920, y);

      if (r.d !== null && r.d !== undefined) {
        ctx.fillStyle = r.d >= 0 ? "#1d9f6f" : "#e11d64";
        ctx.font = "600 18px monospace";
        ctx.fillText(r.d >= 0 ? `+${r.d}` : String(r.d), 976, y - 4);
      }

      ctx.textAlign = "left";
      y += 122;
    });

    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath();
    ctx.moveTo(104, 1140);
    ctx.lineTo(976, 1140);
    ctx.stroke();

    ctx.fillStyle = "#8a837c";
    ctx.font = "500 20px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("Private report — no selfie stored on card", 104, 1212);

    ctx.textAlign = "right";
    ctx.fillStyle = "#f5f1ec";
    ctx.font = "600 22px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("mirhaandco.com/tools/analysis", 976, 1212);

    const link = document.createElement("a");
    link.download = `mirha-skin-record-${new Date().toISOString().slice(0, 10)}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const whatsappShareUrl =
    report && overallScore !== null
      ? `https://wa.me/?text=${encodeURIComponent(
          `Mirha & Co. Skin Record — ${overallScore}/100\n` +
            `Barrier ${report.barrierScore} · Acne ${report.acneScore} · Redness ${report.rednessScore} · Oil ${report.oilinessScore}\n` +
            (climateContext ? `${climateContext.city} · ${climateContext.humidity}% RH · ${climateContext.waterCategory}\n` : "") +
            `https://www.mirhaandco.com/tools/analysis`
        )}`
      : "#";

  const onCooldown = isLoggedIn && !isAdmin && Boolean(cooldownUntil) && !report;

  const ledgerRows = [
    { idx: "01", label: "Moisture Barrier", val: displayScores?.barrier ?? null, d: deltas?.barrier },
    { idx: "02", label: "Acne & Congestion", val: displayScores?.acne ?? null, d: deltas?.acne },
    { idx: "03", label: "Redness & Calm", val: displayScores?.redness ?? null, d: deltas?.redness },
    { idx: "04", label: "Oil Balance", val: displayScores?.oiliness ?? null, d: deltas?.oiliness },
  ];

  return (
    <div className="sk-root">
      <style>{`
        .sk-root {
          --sk-ink: #141210;
          --sk-muted: #6e6760;
          --sk-subtle: #999189;
          --sk-line: rgba(20, 18, 16, 0.14);
          --sk-line-soft: rgba(20, 18, 16, 0.08);
          --sk-paper: #f6f2ec;
          --sk-surface: #ece6de;
          --sk-aperture: #131110;
          --sk-btn-bg: #141210;
          --sk-btn-ink: #faf7f3;
          --sk-accent: #e11d64;
          width: 100%;
          max-width: 100%;
          overflow-x: clip;
          color: var(--sk-ink);
          font-family: var(--font-dm-sans), -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-text-size-adjust: 100%;
        }
        html.dark .sk-root, .dark .sk-root {
          --sk-ink: #f3efe9;
          --sk-muted: #9e968e;
          --sk-subtle: #6e6862;
          --sk-line: rgba(243, 239, 233, 0.14);
          --sk-line-soft: rgba(243, 239, 233, 0.08);
          --sk-paper: #0d0c0b;
          --sk-surface: #151312;
          --sk-aperture: #141211;
          --sk-btn-bg: #f3efe9;
          --sk-btn-ink: #12100e;
        }
        .sk-root button, .sk-root a {
          -webkit-tap-highlight-color: transparent;
        }

        /* Editorial Masthead */
        .sk-masthead {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 12px 24px;
          padding-bottom: clamp(16px, 2.4vw, 24px);
          border-bottom: 1px solid var(--sk-line);
          margin-bottom: clamp(22px, 3vw, 34px);
        }
        .sk-kicker {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--sk-muted);
          margin: 0 0 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .sk-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--sk-accent);
          display: inline-block;
          flex-shrink: 0;
        }
        .sk-title {
          font-family: var(--font-playfair), Georgia, serif;
          font-size: clamp(2.15rem, 5vw, 3.65rem);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: -0.025em;
          margin: 0;
          color: var(--sk-ink);
          text-wrap: balance;
        }
        .sk-title em {
          font-style: italic;
          color: var(--sk-muted);
        }
        .sk-meta-right {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px 20px;
          font-size: 12px;
          letter-spacing: 0.04em;
          color: var(--sk-muted);
        }
        .sk-meta-link {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: var(--sk-ink);
          text-decoration: none;
          border-bottom: 1px solid var(--sk-line);
          padding-bottom: 2px;
          font-weight: 500;
        }

        /* Asymmetric Architectural Studio */
        .sk-studio {
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
          gap: clamp(24px, 4.5vw, 60px);
          align-items: start;
        }
        @media (max-width: 900px) {
          .sk-studio {
            grid-template-columns: minmax(0, 1fr);
            gap: 28px;
          }
        }

        /* Left: Pure Optical Aperture (zero rounded SaaS card glow) */
        .sk-aperture-wrap {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .sk-aperture {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 4.35;
          max-height: 540px;
          background: var(--sk-aperture);
          border: 1px solid var(--sk-line);
          border-radius: 3px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #f3efe9;
        }
        @media (min-width: 901px) and (max-height: 820px) {
          .sk-aperture {
            aspect-ratio: 4 / 3.45;
            max-height: 410px;
          }
        }
        @media (max-width: 480px) {
          .sk-aperture {
            aspect-ratio: 3 / 3.55;
            max-height: 430px;
          }
        }

        /* Subtle Leica-style viewfinder crosshairs */
        .sk-xhair-h, .sk-xhair-v {
          position: absolute;
          pointer-events: none;
          background: rgba(243, 239, 233, 0.11);
        }
        .sk-xhair-h { left: 10%; right: 10%; top: 50%; height: 1px; }
        .sk-xhair-v { top: 10%; bottom: 10%; left: 50%; width: 1px; }
        .sk-mark {
          position: absolute;
          width: 14px;
          height: 14px;
          border-color: rgba(243, 239, 233, 0.34);
          border-style: solid;
          pointer-events: none;
        }
        .sk-m-tl { top: 20px; left: 20px; border-width: 1px 0 0 1px; }
        .sk-m-tr { top: 20px; right: 20px; border-width: 1px 1px 0 0; }
        .sk-m-bl { bottom: 20px; left: 20px; border-width: 0 0 1px 1px; }
        .sk-m-br { bottom: 20px; right: 20px; border-width: 0 1px 1px 0; }

        .sk-aperture-index {
          position: absolute;
          top: 20px;
          left: 44px;
          font-size: 10px;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          letter-spacing: 0.16em;
          color: rgba(243, 239, 233, 0.5);
          pointer-events: none;
        }
        .sk-aperture-res {
          position: absolute;
          bottom: 20px;
          right: 44px;
          font-size: 10px;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          letter-spacing: 0.14em;
          color: rgba(243, 239, 233, 0.45);
          pointer-events: none;
        }

        /* Razor-thin 1px optical scanline */
        .sk-scanline {
          position: absolute;
          left: 0;
          right: 0;
          height: 1.5px;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.85) 35%, #e11d64 50%, rgba(255,255,255,0.85) 65%, transparent 100%);
          animation: skSweep 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite;
          z-index: 6;
        }
        @keyframes skSweep {
          0% { top: 8%; opacity: 0.4; }
          15% { opacity: 1; }
          50% { top: 92%; opacity: 1; }
          85% { opacity: 1; }
          100% { top: 8%; opacity: 0.4; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sk-scanline { animation: none; top: 50%; }
        }

        .sk-actions-bar {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
          padding: 12px 0;
          border-bottom: 1px solid var(--sk-line);
        }
        .sk-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 44px;
          padding: 0 14px;
          border-radius: 2px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          border: 1px solid var(--sk-line);
          background: transparent;
          color: var(--sk-ink);
          text-decoration: none;
          transition: opacity 0.18s ease, background 0.18s ease, color 0.18s ease;
          white-space: nowrap;
          box-sizing: border-box;
          width: 100%;
        }
        .sk-btn:hover:not(:disabled) {
          opacity: 0.85;
        }
        .sk-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .sk-btn-solid {
          background: var(--sk-btn-bg);
          color: var(--sk-btn-ink);
          border-color: var(--sk-btn-bg);
        }
        .sk-btn-outline {
          background: transparent;
        }

        /* Clean Inline Location & Sensitivity Rows */
        .sk-inline-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 0;
          border-bottom: 1px solid var(--sk-line-soft);
          font-size: 13px;
        }
        .sk-inline-label {
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--sk-muted);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .sk-inline-control {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          justify-content: flex-end;
        }
        .sk-select {
          background-color: transparent !important;
          background-image: none;
          border: none !important;
          box-shadow: none !important;
          color: var(--sk-ink) !important;
          font-size: 13.5px;
          font-weight: 500;
          padding: 4px 2px;
          min-height: 36px;
          outline: none;
          border-radius: 0;
          width: auto;
          cursor: pointer;
          text-align: right;
          box-sizing: border-box;
        }
        .sk-select option {
          background: #141210;
          color: #f3efe9;
        }
        .sk-sens-drawer {
          padding: 12px 0 16px;
          border-bottom: 1px solid var(--sk-line-soft);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .sk-sens-form {
          display: flex;
          gap: 8px;
          width: 100%;
          align-items: center;
        }
        .sk-sens-input {
          flex: 1 1 auto;
          min-width: 0;
          min-height: 40px;
          padding: 0 10px;
          background: transparent;
          border: 1px solid var(--sk-line);
          border-radius: 2px;
          color: var(--sk-ink);
          font-size: 13px;
          outline: none;
          box-sizing: border-box;
        }
        .sk-sens-input:focus {
          border-color: var(--sk-ink);
        }
        .sk-sens-add-btn {
          min-height: 40px;
          padding: 0 14px;
          background: var(--sk-btn-bg);
          color: var(--sk-btn-ink);
          border: 1px solid var(--sk-btn-bg);
          border-radius: 2px;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
          white-space: nowrap;
        }
        .sk-sens-add-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .sk-chip-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .sk-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 8px 4px 10px;
          border: 1px solid var(--sk-line);
          border-radius: 2px;
          font-size: 12px;
          color: var(--sk-ink);
          background: transparent;
        }
        .sk-chip button {
          background: none;
          border: none;
          padding: 0;
          color: var(--sk-muted);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
        }
        .sk-chip button:hover {
          color: var(--sk-accent);
        }
        @media (max-width: 960px), (pointer: coarse) {
          .sk-select, .sk-sens-input {
            font-size: 16px;
            min-height: 42px;
          }
          .sk-sens-add-btn {
            min-height: 42px;
          }
        }
        @media (max-width: 900px) {
          .sk-ledger {
            padding-top: 8px;
          }
        }

        /* Right: Quiet Typographic Ledger (no card soup!) */
        .sk-ledger {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .sk-big-score-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 18px;
          border-bottom: 1px solid var(--sk-line);
        }
        .sk-big-num {
          font-family: var(--font-playfair), Georgia, serif;
          font-size: clamp(3.6rem, 8vw, 5.4rem);
          font-weight: 400;
          line-height: 0.9;
          letter-spacing: -0.04em;
          color: var(--sk-ink);
        }
        .sk-big-denom {
          font-family: var(--font-playfair), Georgia, serif;
          font-size: 1.25rem;
          color: var(--sk-subtle);
          margin-left: 6px;
        }
        .sk-score-caption {
          text-align: right;
        }
        .sk-score-caption strong {
          display: block;
          font-size: 11px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--sk-ink);
          margin-bottom: 3px;
        }
        .sk-score-caption span {
          font-size: 12.5px;
          color: var(--sk-muted);
        }

        .sk-metric-row {
          display: grid;
          grid-template-columns: 28px minmax(110px, 1fr) minmax(60px, 110px) 44px;
          align-items: center;
          gap: 12px;
          padding: 18px 0;
          border-bottom: 1px solid var(--sk-line-soft);
        }
        @media (max-width: 400px) {
          .sk-metric-row {
            grid-template-columns: 24px 1fr 42px;
            gap: 8px;
          }
          .sk-bar-track {
            display: none;
          }
        }
        .sk-metric-idx {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 11px;
          color: var(--sk-subtle);
        }
        .sk-metric-label {
          font-family: var(--font-playfair), Georgia, serif;
          font-size: 1.08rem;
          color: var(--sk-ink);
          min-width: 0;
        }
        .sk-bar-track {
          height: 2px;
          background: var(--sk-line);
          width: 100%;
          position: relative;
          overflow: hidden;
        }
        .sk-bar-fill {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          transition: width 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sk-metric-val {
          text-align: right;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 13.5px;
          font-weight: 600;
          color: var(--sk-ink);
        }

        .sk-notes-list {
          margin: 22px 0 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }
        .sk-notes-list li {
          font-size: 13px;
          line-height: 1.55;
          color: var(--sk-muted);
          display: flex;
          gap: 10px;
        }
        .sk-notes-dash {
          color: var(--sk-subtle);
          flex-shrink: 0;
        }

        /* Notice / Photo Quality */
        .sk-notice {
          margin-top: 14px;
          padding: 12px 14px;
          border-left: 2px solid var(--sk-accent);
          background: var(--sk-surface);
          font-size: 13px;
          line-height: 1.55;
          color: var(--sk-ink);
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }
        .sk-notice.warn {
          border-left-color: #d97736;
        }

        /* Results Section — Seamless Editorial Report */
        .sk-report {
          margin-top: clamp(40px, 6vw, 68px);
          padding-top: clamp(28px, 4vw, 44px);
          border-top: 1px solid var(--sk-line);
        }
        .sk-report-head {
          display: grid;
          grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.6fr);
          gap: 24px 48px;
          align-items: end;
          padding-bottom: 28px;
          border-bottom: 1px solid var(--sk-line);
        }
        @media (max-width: 820px) {
          .sk-report-head {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        .sk-report-headline {
          font-family: var(--font-playfair), Georgia, serif;
          font-size: clamp(1.75rem, 3.6vw, 2.55rem);
          font-weight: 400;
          line-height: 1.15;
          margin: 0 0 12px;
          color: var(--sk-ink);
        }
        .sk-report-summary {
          font-size: 15px;
          line-height: 1.65;
          color: var(--sk-muted);
          margin: 0;
          max-width: 660px;
        }

        .sk-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          border-bottom: 1px solid var(--sk-line);
          margin-top: 28px;
        }
        .sk-tab {
          background: none;
          border: none;
          border-bottom: 2px solid transparent;
          padding: 12px 0;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--sk-subtle);
          cursor: pointer;
          margin-bottom: -1px;
        }
        .sk-tab.active {
          color: var(--sk-ink);
          border-bottom-color: var(--sk-ink);
        }

        .sk-protocol-row {
          display: grid;
          grid-template-columns: 40px minmax(0, 1fr);
          gap: 12px;
          padding: 18px 0;
          border-bottom: 1px solid var(--sk-line-soft);
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--sk-ink);
        }
        .sk-protocol-num {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 11.5px;
          color: var(--sk-subtle);
          padding-top: 3px;
        }

        .sk-products {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-top: 16px;
        }
        .sk-product {
          display: flex;
          flex-direction: column;
          gap: 8px;
          text-decoration: none;
          color: var(--sk-ink);
          border-bottom: 1px solid var(--sk-line);
          padding-bottom: 12px;
          min-width: 0;
        }
        .sk-product-img {
          width: 100%;
          height: 118px;
          object-fit: contain;
          background: #ffffff;
          padding: 12px;
          border-radius: 2px;
          flex-shrink: 0;
          box-sizing: border-box;
        }
        .sk-product-body {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
          flex: 1;
        }
        .sk-product-name {
          font-family: var(--font-playfair), Georgia, serif;
          font-size: 0.96rem;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @media (max-width: 860px) {
          .sk-products {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .sk-products {
            grid-template-columns: minmax(0, 1fr);
            gap: 0;
            margin-top: 10px;
          }
          .sk-product {
            flex-direction: row;
            align-items: center;
            gap: 12px;
            padding: 11px 0;
          }
          .sk-product-img {
            width: 66px;
            height: 66px;
            padding: 6px;
          }
          .sk-product-name {
            font-size: 0.92rem;
          }
        }
      `}</style>

      {/* Editorial Masthead */}
      <header className="sk-masthead">
        <div>
          <p className="sk-kicker">
            <span className="sk-dot" /> Diagnostic No. 01 · Climate-Calibrated
          </p>
          <h1 className="sk-title">
            Skin <em>Assessment</em>
          </h1>
        </div>
        <div className="sk-meta-right">
          <span>
            {isAdmin
              ? "Admin · Unlimited"
              : !isLoggedIn
              ? "1 Free Scan / Week"
              : onCooldown
              ? `Next Scan: ${formatUnlockDate(cooldownUntil)}`
              : "Weekly Scan Ready"}
          </span>
          <Link href="/dashboard/analysis" className="sk-meta-link">
            History <ArrowUpRight size={13} />
          </Link>
        </div>
      </header>

      {/* Asymmetric Studio */}
      <div className="sk-studio">
        {/* LEFT: Pure Optical Aperture */}
        <section className="sk-aperture-wrap">
          <div className="sk-aperture">
            <span className="sk-xhair-h" />
            <span className="sk-xhair-v" />
            <span className="sk-mark sk-m-tl" />
            <span className="sk-mark sk-m-tr" />
            <span className="sk-mark sk-m-bl" />
            <span className="sk-mark sk-m-br" />
            <span className="sk-aperture-index">
              {analyzing ? SCAN_STAGES[scanStageIdx] : isCameraActive ? "LIVE OPTICS" : "MIRHA LAB / 01"}
            </span>
            <span className="sk-aperture-res">
              {activeCity ? activeCity.toUpperCase() : "GLOBAL"}
            </span>

            {analyzing && <div className="sk-scanline" />}

            {!isLoggedIn ? (
              <div style={{ textAlign: "center", padding: "24px", zIndex: 2, maxWidth: "300px" }}>
                <p style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.45rem", margin: "0 0 8px", color: "#f3efe9" }}>
                  Sign in to assess
                </p>
                <p style={{ fontSize: "12.5px", color: "#9e968e", margin: "0 0 22px", lineHeight: 1.55 }}>
                  1 free climate-calibrated scan every 7 days.
                </p>
                <a
                  href="/api/auth/google?redirect=/tools/analysis"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    width: "100%",
                    minHeight: "44px",
                    padding: "0 20px",
                    borderRadius: "2px",
                    background: "#f3efe9",
                    color: "#141210",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  Continue with Google
                </a>
                <div style={{ display: "flex", justifyContent: "center", gap: "14px", marginTop: "14px", fontSize: "12px" }}>
                  <Link href="/login?redirect=/tools/analysis" rel="nofollow" style={{ color: "#d5cec6", textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                    Email Sign In
                  </Link>
                  <Link href="/register?redirect=/tools/analysis" rel="nofollow" style={{ color: "#d5cec6", textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                    Create Account
                  </Link>
                </div>
              </div>
            ) : onCooldown ? (
              <div style={{ textAlign: "center", padding: "24px", zIndex: 2, maxWidth: "320px" }}>
                <p style={{ fontSize: "10.5px", fontFamily: "ui-monospace, monospace", letterSpacing: "0.18em", color: "#9e968e", margin: "0 0 10px" }}>
                  NEXT AVAILABLE
                </p>
                <p style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.65rem", margin: "0 0 10px", color: "#f3efe9" }} suppressHydrationWarning>
                  {formatUnlockDate(cooldownUntil)}
                </p>
                <p style={{ fontSize: "12.5px", color: "#9e968e", margin: "0 0 20px", lineHeight: 1.55 }}>
                  Skin changes take 7 days to measure cleanly. Review your last record in the dashboard.
                </p>
                <Link
                  href="/dashboard/analysis"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    minHeight: "42px",
                    padding: "0 18px",
                    border: "1px solid rgba(243,239,233,0.3)",
                    color: "#f3efe9",
                    fontSize: "11.5px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                  }}
                >
                  Open Last Report <ArrowUpRight size={13} />
                </Link>
              </div>
            ) : isCameraActive ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }}
              />
            ) : selectedImage ? (
              <img
                src={selectedImage}
                alt="Portrait ready for assessment"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: analyzing ? 0.62 : 1,
                  transition: "opacity 0.3s ease",
                  zIndex: 1,
                }}
              />
            ) : (
              <div style={{ textAlign: "center", padding: "24px", zIndex: 2, maxWidth: "280px" }}>
                <p style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1.55rem", fontWeight: 400, margin: "0 0 8px", color: "#f3efe9" }}>
                  Daylight. Bare skin.
                </p>
                <p style={{ fontSize: "12.5px", color: "rgba(243, 239, 233, 0.56)", lineHeight: 1.55, margin: 0 }}>
                  Face a window straight on without beauty filters. Photos are never published.
                </p>
              </div>
            )}

            <canvas ref={canvasRef} style={{ display: "none" }} />
          </div>

          {/* Primary Controls directly under the Aperture */}
          {isLoggedIn && !onCooldown && (
            <div className="sk-actions-bar">
              {isCameraActive ? (
                <>
                  <button type="button" className="sk-btn sk-btn-solid" onClick={captureCameraPhoto}>
                    <Camera size={14} /> Capture Frame
                  </button>
                  <button type="button" className="sk-btn sk-btn-outline" onClick={stopCamera}>
                    Cancel
                  </button>
                </>
              ) : selectedImage ? (
                <>
                  <button
                    type="button"
                    className="sk-btn sk-btn-solid"
                    onClick={handleRunAnalysis}
                    disabled={analyzing}
                  >
                    {analyzing ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Analyzing...
                      </>
                    ) : (
                      "Run Assessment"
                    )}
                  </button>
                  <button
                    type="button"
                    className="sk-btn sk-btn-outline"
                    onClick={resetPhoto}
                    disabled={analyzing}
                  >
                    <RotateCcw size={13} /> Retake
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="sk-btn sk-btn-solid" onClick={startCamera}>
                    <Camera size={14} /> Take Photo
                  </button>
                  <button
                    type="button"
                    className="sk-btn sk-btn-outline"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={14} /> Upload
                  </button>
                </>
              )}
            </div>
          )}

          {/* Quiet Inline Location Row */}
          <div className="sk-inline-row" style={useCustomCity ? { borderBottomColor: "transparent", paddingBottom: "6px" } : undefined}>
            <span className="sk-inline-label">Location</span>
            <div className="sk-inline-control">
              {!useCustomCity && (
                <select
                  className="sk-select"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  {CITY_PRESETS.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={() => setUseCustomCity((v) => !v)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--sk-muted)",
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  padding: "6px 0",
                  whiteSpace: "nowrap",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
              >
                {useCustomCity ? "Use list" : "Custom"}
              </button>
            </div>
          </div>

          {useCustomCity && (
            <div className="sk-sens-drawer" style={{ paddingTop: "4px" }}>
              <input
                type="text"
                className="sk-sens-input"
                placeholder="Type any city (e.g. Pune, Jaipur, Singapore)..."
                value={customCity}
                onChange={(e) => setCustomCity(e.target.value)}
              />
            </div>
          )}

          {isLoggedIn && (
            <>
              <div className="sk-inline-row" style={showSensEditor ? { borderBottomColor: "transparent", paddingBottom: "6px" } : undefined}>
                <span className="sk-inline-label">Sensitivity List</span>
                <button
                  type="button"
                  onClick={() => setShowSensEditor((v) => !v)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--sk-ink)",
                    fontSize: "13px",
                    fontWeight: 500,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "4px 0",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                    textDecorationColor: "var(--sk-line)",
                  }}
                >
                  {showSensEditor
                    ? "Done"
                    : blacklist.length > 0
                    ? `${blacklist.length} excluded · Edit`
                    : "Add allergies"}
                </button>
              </div>

              {showSensEditor && (
                <div className="sk-sens-drawer">
                  <form className="sk-sens-form" onSubmit={handleAddSensitivity}>
                    <input
                      type="text"
                      className="sk-sens-input"
                      placeholder="e.g. Fragrance, Salicylic Acid, Retinol..."
                      value={newSensitivity}
                      onChange={(e) => setNewSensitivity(e.target.value)}
                      disabled={savingSens}
                    />
                    <button
                      type="submit"
                      className="sk-sens-add-btn"
                      disabled={savingSens || !newSensitivity.trim()}
                    >
                      {savingSens ? <Loader2 size={13} className="animate-spin" /> : <Plus size={13} />}
                      Add
                    </button>
                  </form>

                  {blacklist.length > 0 ? (
                    <div className="sk-chip-list">
                      {blacklist.map((item) => (
                        <span key={item} className="sk-chip">
                          {item}
                          <button
                            type="button"
                            aria-label={`Remove ${item}`}
                            onClick={() => handleRemoveSensitivity(item)}
                            disabled={savingSens}
                          >
                            <X size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span style={{ fontSize: "12px", color: "var(--sk-subtle)" }}>
                      Nothing excluded yet. Items added here are avoided in your scan &amp; product picks.
                    </span>
                  )}

                  {sensError && (
                    <span style={{ fontSize: "12px", color: "var(--sk-accent)" }}>{sensError}</span>
                  )}
                </div>
              )}
            </>
          )}

          {errorMsg && (
            <div className={`sk-notice ${photoQualityIssue ? "warn" : ""}`}>
              <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: "2px" }} />
              <span>
                {photoQualityIssue && <strong>Slot preserved. </strong>}
                {errorMsg}
              </span>
            </div>
          )}

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            style={{ display: "none" }}
          />
          <input
            type="file"
            ref={cameraInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            capture="user"
            style={{ display: "none" }}
          />
        </section>

        {/* RIGHT: Quiet Typographic Baseline Ledger */}
        <aside className="sk-ledger">
          <div className="sk-big-score-row">
            <div>
              <span className="sk-big-num">{overallScore !== null ? overallScore : "—"}</span>
              {overallScore !== null && <span className="sk-big-denom">/ 100</span>}
            </div>
            <div className="sk-score-caption">
              <strong>{report ? "Current Score" : previousScan ? "Last Baseline" : "No Baseline Yet"}</strong>
              <span>
                {userName ? `${userName.split(" ")[0]} · ` : ""}
                {overallScore !== null ? toneWord(overallScore) : "Awaiting portrait"}
                {overallDelta !== null && (
                  <> · {overallDelta >= 0 ? `+${overallDelta}` : overallDelta} vs prior</>
                )}
              </span>
            </div>
          </div>

          <div>
            {ledgerRows.map((row) => (
              <div key={row.idx} className="sk-metric-row">
                <span className="sk-metric-idx">{row.idx}</span>
                <span className="sk-metric-label">{row.label}</span>
                <div className="sk-bar-track">
                  {row.val !== null && (
                    <div
                      className="sk-bar-fill"
                      style={{
                        width: `${row.val}%`,
                        background: toneColor(row.val),
                      }}
                    />
                  )}
                </div>
                <span className="sk-metric-val">{row.val !== null ? row.val : "—"}</span>
              </div>
            ))}
          </div>

          <ul className="sk-notes-list">
            <li>
              <span className="sk-notes-dash">—</span>
              <span>
                Calibrated against your city&apos;s humidity and municipal tap water hardness, not a generic selfie rubric.
              </span>
            </li>
            <li>
              <span className="sk-notes-dash">—</span>
              <span>
                Each new assessment compares directly to your prior record so real weekly change stands out.
              </span>
            </li>
            <li>
              <span className="sk-notes-dash">—</span>
              <span>
                Dark, blurred, or non-face images are rejected automatically without consuming your 7-day slot.
              </span>
            </li>
          </ul>
        </aside>
      </div>

      {/* Seamless Editorial Report Output */}
      {report && overallScore !== null && (
        <section ref={resultsRef} className="sk-report">
          <div className="sk-report-head">
            <div>
              <p className="sk-kicker" style={{ marginBottom: "10px" }}>
                <span className="sk-dot" />
                {report.skinTypeLabel || "Assessment Report"}
                {climateContext
                  ? ` · ${climateContext.city} · ${climateContext.humidity}% RH · ${climateContext.waterCategory} Water`
                  : ""}
              </p>
              <h2 className="sk-report-headline">
                {report.headline || "Weekly Assessment Summary"}
              </h2>
              <p className="sk-report-summary">{report.summary}</p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "flex-start" }}>
              <button type="button" className="sk-btn sk-btn-solid" onClick={handleDownloadScoreCard}>
                <Download size={14} /> Save Card
              </button>
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sk-btn sk-btn-outline"
              >
                <Share2 size={14} /> Share
              </a>
            </div>
          </div>

          {flaggedSensitivities.length > 0 && (
            <div className="sk-notice warn" style={{ marginTop: "20px" }}>
              <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: "2px" }} />
              <span>
                Sensitivity overlap noted for <strong>{flaggedSensitivities.join(", ")}</strong>. Matching products have been excluded below.
              </span>
            </div>
          )}

          {/* Clean Underline Tabs */}
          <div className="sk-tabs">
            <button
              type="button"
              className={`sk-tab ${activeTab === "am" ? "active" : ""}`}
              onClick={() => setActiveTab("am")}
            >
              AM Protocol
            </button>
            <button
              type="button"
              className={`sk-tab ${activeTab === "pm" ? "active" : ""}`}
              onClick={() => setActiveTab("pm")}
            >
              PM Protocol
            </button>
            <button
              type="button"
              className={`sk-tab ${activeTab === "notes" ? "active" : ""}`}
              onClick={() => setActiveTab("notes")}
            >
              Findings
            </button>
          </div>

          <div>
            {activeTab === "am" &&
              (report.amPlan?.length ? report.amPlan : report.routineAdjustments).map((step, i) => (
                <div key={i} className="sk-protocol-row">
                  <span className="sk-protocol-num">0{i + 1}</span>
                  <span>{step}</span>
                </div>
              ))}

            {activeTab === "pm" &&
              (report.pmPlan?.length ? report.pmPlan : report.routineAdjustments).map((step, i) => (
                <div key={i} className="sk-protocol-row">
                  <span className="sk-protocol-num">0{i + 1}</span>
                  <span>{step}</span>
                </div>
              ))}

            {activeTab === "notes" && (
              <>
                {report.concerns.map((c, i) => (
                  <div key={`c-${i}`} className="sk-protocol-row">
                    <span className="sk-protocol-num">OB</span>
                    <span>{c}</span>
                  </div>
                ))}
                {report.routineAdjustments.map((a, i) => (
                  <div key={`a-${i}`} className="sk-protocol-row">
                    <span className="sk-protocol-num">RX</span>
                    <span>{a}</span>
                  </div>
                ))}
              </>
            )}
          </div>

          {recommendedProducts.length > 0 && (
            <div style={{ marginTop: "40px" }}>
              <p className="sk-kicker" style={{ marginBottom: "6px" }}>
                Selected For This Profile
              </p>
              <div className="sk-products">
                {recommendedProducts.map((prod) => (
                  <Link key={prod.asin} href={`/product/${prod.asin}`} className="sk-product">
                    {prod.imageUrl && (
                      <img src={prod.imageUrl} alt={prod.name} className="sk-product-img" />
                    )}
                    <div className="sk-product-body">
                      <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--sk-muted)" }}>
                        {prod.brand}
                      </span>
                      <span className="sk-product-name">{prod.name}</span>
                      <span style={{ fontSize: "11.5px", color: "var(--sk-muted)", marginTop: "auto", display: "inline-flex", alignItems: "center", gap: "3px" }}>
                        View <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
