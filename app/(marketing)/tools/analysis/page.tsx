import type { Metadata } from "next";
import FreeAnalysisToolClient from "./FreeAnalysisToolClient";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Free Weekly AI Skin Scan | Mirha & Co.",
  description:
    "Upload one selfie for a climate-calibrated read on moisture barrier strength, congestion, redness, and oil levels — 1 free scan every 7 days with your Mirha & Co. account.",
  alternates: {
    canonical: "https://www.mirhaandco.com/tools/analysis",
  },
  openGraph: {
    title: "Free Weekly AI Skin Scan | Mirha & Co.",
    description:
      "Get 1 free climate-calibrated AI skin scan every 7 days. Track week-over-week barrier, acne, redness, and oil progress.",
    url: "https://www.mirhaandco.com/tools/analysis",
    siteName: "Mirha & Co.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Weekly AI Skin Scan | Mirha & Co.",
    description:
      "1 Free climate-calibrated AI skin scan every 7 days per account. Track week-over-week progress & get a 7-day AM/PM protocol.",
  },
};

export default async function FreeSkinAnalysisToolPage() {
  const session = await getSession();
  const isLoggedIn = !!session?.userId;
  const user = session?.user;

  let initialReportData: {
    report: any;
    climateContext: any;
    deltas: any;
    flaggedSensitivities: string[];
    recommendedProducts: any[];
    createdAt: string;
  } | null = null;
  let previousScan: {
    barrierScore: number;
    acneScore: number;
    rednessScore: number;
    oilinessScore: number;
    createdAt: string;
  } | null = null;
  let nextAvailableAt: string | null = null;
  let initialBlacklist: string[] = [];

  if (session?.userId) {
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const recentScans = await prisma.faceAnalysis.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: "desc" },
      take: 2,
    });
    const latest = recentScans[0];
    const prior = recentScans[1];
    if (latest) {
      let parsed: any = latest.detailedJson;
      if (typeof parsed === "string") {
        try {
          parsed = JSON.parse(parsed);
        } catch {
          parsed = {};
        }
      }
      parsed = parsed && typeof parsed === "object" ? parsed : {};

      previousScan = {
        barrierScore: latest.barrierScore ?? 50,
        acneScore: latest.acneScore ?? 50,
        rednessScore: latest.rednessScore ?? 50,
        oilinessScore: latest.oilinessScore ?? 50,
        createdAt: latest.createdAt.toISOString(),
      };

      const computedDeltas =
        parsed.deltas ||
        (prior
          ? {
              barrier: (latest.barrierScore ?? 50) - (prior.barrierScore ?? 50),
              acne: (latest.acneScore ?? 50) - (prior.acneScore ?? 50),
              redness: (latest.rednessScore ?? 50) - (prior.rednessScore ?? 50),
              oiliness: (latest.oilinessScore ?? 50) - (prior.oilinessScore ?? 50),
            }
          : null);

      initialReportData = {
        report: {
          barrierScore: latest.barrierScore ?? parsed.barrierScore ?? 70,
          acneScore: latest.acneScore ?? parsed.acneScore ?? 70,
          rednessScore: latest.rednessScore ?? parsed.rednessScore ?? 70,
          oilinessScore: latest.oilinessScore ?? parsed.oilinessScore ?? 70,
          skinTypeLabel: parsed.skinTypeLabel || "Assessed Profile",
          headline: parsed.headline || "",
          summary: parsed.summary || "",
          concerns: Array.isArray(parsed.concerns) ? parsed.concerns : [],
          routineAdjustments: Array.isArray(parsed.routineAdjustments) ? parsed.routineAdjustments : [],
          amPlan: Array.isArray(parsed.amPlan) ? parsed.amPlan : [],
          pmPlan: Array.isArray(parsed.pmPlan) ? parsed.pmPlan : [],
          agentWelcomeMessage: parsed.agentWelcomeMessage || "",
          climateContext: parsed.climateContext || undefined,
        },
        climateContext: parsed.climateContext || null,
        deltas: computedDeltas,
        flaggedSensitivities: Array.isArray(parsed.flaggedSensitivities) ? parsed.flaggedSensitivities : [],
        recommendedProducts: Array.isArray(parsed.recommendedProducts) ? parsed.recommendedProducts : [],
        createdAt: latest.createdAt.toISOString(),
      };

      if (!user?.isAdmin && Date.now() - latest.createdAt.getTime() < sevenDaysMs) {
        nextAvailableAt = new Date(latest.createdAt.getTime() + sevenDaysMs).toISOString();
      }
    }

    if (user?.skinProfile) {
      try {
        const parsed = JSON.parse(user.skinProfile);
        if (Array.isArray(parsed?.blacklist)) {
          initialBlacklist = parsed.blacklist
            .map((x: unknown) => String(x || "").trim())
            .filter((s: string) => s.length > 0);
        }
      } catch {
        // ignore
      }
    }
  }

  const siteUrl = "https://www.mirhaandco.com";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Mirha & Co. Free Weekly AI Skin Analyzer",
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    url: `${siteUrl}/tools/analysis`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      description:
        "1 Free climate-calibrated AI skin scan every 7 days per account with week-over-week progress tracking.",
    },
    description:
      "Climate-calibrated AI face scanner analyzing moisture barrier health, acne congestion, redness sensitivity, and sebum oiliness with week-over-week tracking.",
  };

  return (
    <>
      <script
        id="free-skin-scan-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="mirha-tool-page relative min-h-screen pb-24 bg-[#faf6f0] text-[#161412] dark:bg-[#0c0a09] dark:text-[#f7f5f2]">
        <div
          style={{
            maxWidth: "1180px",
            width: "100%",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: "max(clamp(12px, 3vw, 28px), env(safe-area-inset-left))",
            paddingRight: "max(clamp(12px, 3vw, 28px), env(safe-area-inset-right))",
            paddingTop: "clamp(18px, 3vw, 32px)",
            paddingBottom: "max(24px, env(safe-area-inset-bottom))",
            boxSizing: "border-box",
          }}
        >
          <FreeAnalysisToolClient
            isLoggedIn={isLoggedIn}
            isAdmin={Boolean(user?.isAdmin)}
            userName={user?.name || ""}
            previousScan={previousScan}
            initialReportData={initialReportData}
            nextAvailableAt={nextAvailableAt}
            initialBlacklist={initialBlacklist}
          />
        </div>
      </main>
    </>
  );
}
