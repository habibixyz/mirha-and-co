import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redisCache } from "@/lib/redis";
import { generateWithRetry } from "@/lib/ai";
import { CITY_DATA } from "@/lib/water-data";
import { resolveLocationDataLive } from "@/lib/geocoding";

interface ClimateContext {
  city: string;
  tempC: number;
  humidity: number;
  ppm: number;
  waterCategory: string;
}

async function resolveScanClimate(cityInput?: string | null): Promise<ClimateContext | null> {
  const cleaned = (cityInput || "").trim().slice(0, 80);
  if (!cleaned) return null;

  const slug = cleaned
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

  // Fast instant lookup from curated city telemetry (0 external API latency)
  if (slug && Object.prototype.hasOwnProperty.call(CITY_DATA, slug)) {
    const c = CITY_DATA[slug];
    return {
      city: c.name,
      tempC: c.avgTempC,
      humidity: c.avgHumidity,
      ppm: c.ppm,
      waterCategory: c.category,
    };
  }

  // Live geocoding fallback with strict 2.5s ceiling so scanning never stalls
  try {
    const live = await Promise.race([
      resolveLocationDataLive({ city: cleaned }),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 2500)),
    ]);
    if (live) {
      return {
        city: live.city || cleaned,
        tempC: Math.round(live.temp),
        humidity: Math.round(live.humidity),
        ppm: Math.round(live.ppm),
        waterCategory: live.waterCategory,
      };
    }
  } catch {
    // Continue scan without climate context
  }
  return null;
}

function parseUserBlacklist(skinProfile?: string | null): string[] {
  if (!skinProfile) return [];
  try {
    const parsed = JSON.parse(skinProfile);
    if (Array.isArray(parsed?.blacklist)) {
      return parsed.blacklist
        .map((item: unknown) => String(item || "").trim())
        .filter((s: string) => s.length > 0)
        .slice(0, 30);
    }
  } catch {
    // ignore malformed profile
  }
  return [];
}

function clampScore(val: unknown, fallback = 50): number {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function isUrlSafeForSsrf(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    
    const hostname = parsed.hostname.toLowerCase();
    
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "0.0.0.0" ||
      hostname === "::1" ||
      hostname.endsWith(".local") ||
      hostname.endsWith(".internal")
    ) {
      return false;
    }

    const ipv4Match = hostname.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (ipv4Match) {
      const [_, a, b] = ipv4Match.map(Number);
      if (a === 10) return false;
      if (a === 172 && b >= 16 && b <= 31) return false;
      if (a === 192 && b === 168) return false;
      if (a === 169 && b === 254) return false;
      if (a === 127) return false;
      if (a === 0) return false;
    }

    return true;
  } catch {
    return false;
  }
}

async function urlToGenerativePart(url: string) {
  try {
    if (!isUrlSafeForSsrf(url)) {
      throw new Error("Invalid or unsafe image URL provided.");
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch image from URL");
    const arrayBuffer = await response.arrayBuffer();
    const contentType = response.headers.get("content-type") || "image/jpeg";
    
    return {
      inlineData: {
        data: Buffer.from(arrayBuffer).toString("base64"),
        mimeType: contentType,
      },
    };
  } catch (error: any) {
    console.error("Error converting image URL to generative part:", error);
    throw new Error(`Failed to process image URL: ${error.message}`);
  }
}

export async function POST(req: Request) {
  try {
    // 1. IP Detection for Rate Limiting & Abuse Prevention
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    // 2. Check Auth Session — must come before body parse so unauthed
    //    requests get 401, not 400, regardless of body contents.
    const session = await getSession();
    const userId = session?.userId || null;

    if (!userId) {
      return NextResponse.json(
        {
          error: "Authentication required",
          message: "Please sign in to run your free weekly skin scan.",
        },
        { status: 401 }
      );
    }

    // 3. Parse & validate request body (auth confirmed above)
    const body = await req.json();
    const { image, city } = body || {};
    if (!image || typeof image !== "string") {
      return NextResponse.json({ error: "Single image string is required for analysis." }, { status: 400 });
    }
    const requestedCity =
      typeof city === "string" && city.trim().length > 0
        ? city.trim().slice(0, 80)
        : req.headers.get("x-vercel-ip-city") || "";

    let user: any = null;
    let isPro = false;
    let hasCredits = false;

    if (userId) {
      user = await prisma.user.findUnique({
        where: { id: userId },
        include: { subscription: true },
      });
      if (user) {
        isPro =
          (user.subscription?.tier === "pro" && user.subscription?.status === "active") ||
          user.isAdmin;
        // Note: use user.isAdmin to grant admin bypass — do not hardcode emails here.
        hasCredits = user.credits > 0;
      }
    }

    // 3. Abuse Guardrail: 1 Free Scan per Account & IP per 7-Day Window
    const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
    const SEVEN_DAYS_SECS = 7 * 24 * 60 * 60;
    const ipScanKey = `free_scan_ip_7d:${ip}`;
    const userScanKey = `free_scan_user_7d:${userId}`;

    const hasIpScannedThisWeek = await redisCache.get<string>(ipScanKey);
    const hasUserScannedThisWeek = await redisCache.get<string>(userScanKey);

    let recentDbScan = null;
    if (!user?.isAdmin) {
      const sevenDaysAgo = new Date(Date.now() - SEVEN_DAYS_MS);
      recentDbScan = await prisma.faceAnalysis.findFirst({
        where: {
          userId,
          createdAt: { gte: sevenDaysAgo },
        },
        orderBy: { createdAt: "desc" },
      });
    }

    const freeScanAlreadyUsed = !user?.isAdmin && !!(hasIpScannedThisWeek || hasUserScannedThisWeek || recentDbScan);
    let useCredit = false;

    if (!user?.isAdmin && freeScanAlreadyUsed) {
      if (hasCredits) {
        useCredit = true;
      } else {
        const nextAvailable = recentDbScan
          ? new Date(recentDbScan.createdAt.getTime() + SEVEN_DAYS_MS)
          : new Date(Date.now() + SEVEN_DAYS_MS);
        return NextResponse.json(
          {
            error: "Weekly free scan limit reached (1 scan every 7 days).",
            message:
              "You have used your 1 free skin scan for this week. Skin changes take 7 days to measure accurately—your next free scan unlocks next week.",
            requiresSubscription: true,
            nextAvailableAt: nextAvailable.toISOString(),
          },
          { status: 429 }
        );
      }
    }

    // 4. Run Gemini Vision AI Analysis
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key is not configured" }, { status: 500 });
    }

    let imagePart;
    if (image.startsWith("data:")) {
      const mimeType = image.split(";")[0].split(":")[1];
      const base64Data = image.split(",")[1];
      imagePart = {
        inlineData: {
          data: base64Data,
          mimeType,
        },
      };
    } else {
      imagePart = await urlToGenerativePart(image);
    }

    // Fetch previous scan (for week-over-week progress deltas), climate & user sensitivities in parallel
    const [previousScan, climateContext] = await Promise.all([
      prisma.faceAnalysis.findFirst({
        where: { userId },
        orderBy: { createdAt: "desc" },
        select: {
          barrierScore: true,
          acneScore: true,
          rednessScore: true,
          oilinessScore: true,
          createdAt: true,
        },
      }),
      resolveScanClimate(requestedCity),
    ]);
    const userBlacklist = parseUserBlacklist(user?.skinProfile);

    const isNonIndiaCity = Boolean(
      climateContext?.city &&
        /dubai|abu dhabi|sharjah|riyadh|jeddah|dammam|doha|kuwait|muscat|manama|london|new york|los angeles|paris|vancouver|melbourne|perth|austin|singapore|tokyo|toronto|sydney|berlin|amsterdam|zurich|miami|chicago/i.test(
          climateContext.city
        )
    );

    const climatePromptBlock = climateContext
      ? `\n    User Environment Telemetry:\n    - City: ${climateContext.city}\n    - Typical Temp / Humidity: ${climateContext.tempC}°C / ${climateContext.humidity}% RH\n    - Tap Water Hardness: ${climateContext.ppm} PPM (${climateContext.waterCategory})\n    Factor this local climate and tap water hardness directly into your summary, concerns, and AM/PM routine advice.${
          isNonIndiaCity
            ? "\n    - Regional Product Note: Since this user is outside India, include 1–2 widely available global pharmacy or K-beauty product examples by exact name inside amPlan and pmPlan (e.g., CeraVe, La Roche-Posay, Bioderma, The Ordinary, SKIN1004, Beauty of Joseon, Eucerin) with NO URLs or links."
            : ""
        }\n`
      : "";

    const prevScanPromptBlock = previousScan
      ? `\n    Previous Scan Baseline (${previousScan.createdAt.toISOString().slice(0, 10)}):\n    - Barrier: ${previousScan.barrierScore}/100\n    - Acne: ${previousScan.acneScore}/100\n    - Redness: ${previousScan.rednessScore}/100\n    - Oiliness: ${previousScan.oilinessScore}/100\n    Briefly note any meaningful progress or regression versus this prior scan in your summary and agentWelcomeMessage.\n`
      : "";

    const sensitivityPromptBlock =
      userBlacklist.length > 0
        ? `\n    User Saved Sensitivities / Avoid List:\n    - ${userBlacklist.join(", ")}\n    Do NOT recommend these ingredients in routineAdjustments, amPlan, or pmPlan; suggest gentler alternatives instead.\n`
        : "";

    const prompt = `
    You are an expert dermatological AI skin analysis engine for Mirha & Co., a climate-calibrated skincare intelligence platform.

    FIRST, strictly inspect photo quality before scoring:
    - "photoQuality": return one of:
      * "good" — a clear, real human face visible in decent lighting without heavy beauty filters.
      * "no_face" — no human face is clearly visible (object, blank image, wall, animal, etc.).
      * "dim_lighting" — too dark, heavily backlit, or strong yellow/colored light distorting redness/tone.
      * "blurry_or_filtered" — heavily blurred, extreme angle, sunglasses/mask hiding skin, or heavy smoothing filter.
    - "photoQualityNote": 1 concise sentence explaining the quality check (e.g., "Clear natural lighting and framing." or "Photo is too dark around the cheeks—face a window and retake.").
    If "photoQuality" is NOT "good", still return valid JSON with the fields below (fill scores as 0 and empty arrays) so the user can retake cleanly without consuming their weekly scan.
${climatePromptBlock}${prevScanPromptBlock}${sensitivityPromptBlock}
    When photoQuality is "good", analyze and evaluate:
    1. Moisture barrier health (hydration, TEWL, flaking, tight/dry patches).
    2. Acne/congestion (comedones, whiteheads, blackheads, active breakouts, pore congestion).
    3. Redness/sensitivity (inflammation, irritation, flushing, sensitive zones).
    4. Sebum/oiliness balance (T-zone shine vs matte/balanced finish).

    Scoring Rubric (0 to 100 where HIGHER = BETTER/HEALTHIER):
    - 85-100: Excellent (balanced, calm, strong barrier).
    - 70-84: Good (minor localized concerns).
    - 50-69: Moderate (visible congestion, dehydration, redness, or excess oil).
    - 0-49: Needs Care (active inflammation, barrier compromise, or heavy congestion).

    Return ONLY valid JSON with this exact structure (no markdown fences):
    {
      "photoQuality": "good",
      "photoQualityNote": "Clear natural lighting and framing.",
      "skinTypeLabel": "Combination · Slightly Dehydrated",
      "headline": "Short 8-12 word plain-English verdict",
      "barrierScore": 82,
      "acneScore": 76,
      "rednessScore": 88,
      "oilinessScore": 72,
      "summary": "3-4 concise, encouraging sentences combining visual findings with climate/water context when provided. No medical diagnoses.",
      "concerns": ["Specific observed concern 1", "Specific observed concern 2"],
      "routineAdjustments": ["Specific active + concentration + AM/PM timing"],
      "amPlan": ["Step 1: Gentle cleanse...", "Step 2: Treat...", "Step 3: Protect with SPF 50..."],
      "pmPlan": ["Step 1: Cleanse...", "Step 2: Repair...", "Step 3: Seal..."],
      "agentWelcomeMessage": "Warm 1-2 sentence greeting from Mirha summarizing the top takeaway."
    }
    `;

    let responseText = "";
    try {
      responseText = await generateWithRetry([prompt, imagePart]);
    } catch (primaryErr: any) {
      console.error("AI skin analysis generation failed across all models:", primaryErr?.message || primaryErr);
      throw primaryErr;
    }
    const cleanText = responseText.replace(/```json|```/g, "").trim();

    let analysisData: any;
    try {
      const jsonStart = cleanText.indexOf("{");
      const jsonEnd = cleanText.lastIndexOf("}");
      const jsonSlice = jsonStart >= 0 && jsonEnd > jsonStart ? cleanText.slice(jsonStart, jsonEnd + 1) : cleanText;
      analysisData = JSON.parse(jsonSlice);
    } catch {
      console.error("Gemini failed to return valid JSON. Raw response:", responseText);
      return NextResponse.json({ error: "Failed to parse skin analysis report" }, { status: 500 });
    }

    // Photo quality guardrail — do NOT consume weekly scan slot on bad/non-face photos
    const validQualityValues = new Set(["good", "no_face", "dim_lighting", "blurry_or_filtered"]);
    const photoQuality = validQualityValues.has(analysisData?.photoQuality)
      ? analysisData.photoQuality
      : "good";
    if (photoQuality !== "good") {
      const defaultNotes: Record<string, string> = {
        no_face: "We couldn't detect a clear face in this photo. Please upload a straight-on selfie.",
        dim_lighting: "Lighting is too dim to score redness and barrier texture accurately. Face a window and try again.",
        blurry_or_filtered: "This photo looks blurry or heavily filtered. Use a sharp, filter-free selfie for an accurate read.",
      };
      return NextResponse.json(
        {
          photoQualityIssue: true,
          photoQuality,
          error: analysisData?.photoQualityNote || defaultNotes[photoQuality],
          message:
            (analysisData?.photoQualityNote || defaultNotes[photoQuality]) +
            " Your free weekly scan slot was NOT used.",
        },
        { status: 422 }
      );
    }

    // Normalize scores & arrays
    analysisData.barrierScore = clampScore(analysisData.barrierScore, 70);
    analysisData.acneScore = clampScore(analysisData.acneScore, 70);
    analysisData.rednessScore = clampScore(analysisData.rednessScore, 70);
    analysisData.oilinessScore = clampScore(analysisData.oilinessScore, 70);
    analysisData.concerns = Array.isArray(analysisData.concerns) ? analysisData.concerns.slice(0, 5) : [];
    analysisData.routineAdjustments = Array.isArray(analysisData.routineAdjustments) ? analysisData.routineAdjustments.slice(0, 4) : [];
    analysisData.amPlan = Array.isArray(analysisData.amPlan) ? analysisData.amPlan.slice(0, 4) : [];
    analysisData.pmPlan = Array.isArray(analysisData.pmPlan) ? analysisData.pmPlan.slice(0, 4) : [];
    if (climateContext) {
      analysisData.climateContext = climateContext;
    }

    const deltas = previousScan
      ? {
          barrier: analysisData.barrierScore - previousScan.barrierScore,
          acne: analysisData.acneScore - previousScan.acneScore,
          redness: analysisData.rednessScore - previousScan.rednessScore,
          oiliness: analysisData.oilinessScore - previousScan.oilinessScore,
        }
      : null;

    if (deltas) {
      analysisData.deltas = deltas;
      analysisData.previousScanDate = previousScan?.createdAt.toISOString() || null;
    }

    // Detect any overlap with the user's saved Sensitivity Profile / Avoid list
    const fullAdviceText = [
      ...(analysisData.routineAdjustments || []),
      ...(analysisData.amPlan || []),
      ...(analysisData.pmPlan || []),
    ]
      .join(" ")
      .toLowerCase();
    const flaggedSensitivities = userBlacklist.filter((item) =>
      fullAdviceText.includes(item.toLowerCase())
    );

    // Record the free weekly scan rate limit usage in Redis (7-day TTL) ONLY for non-admins after valid scan
    if (!user?.isAdmin) {
      await redisCache.set(ipScanKey, "1", { ex: SEVEN_DAYS_SECS });
      await redisCache.set(userScanKey, "1", { ex: SEVEN_DAYS_SECS });
    }

    // 5. Query products that match the AI's actual ingredient recommendations
    // Extract keywords from routineAdjustments text so products align with
    // what the AI prescribed (e.g. "Niacinamide" → find niacinamide products).
    const adjustmentsText = (analysisData.routineAdjustments || []).join(" ").toLowerCase();

    // Ingredient / category keyword map — order matters (most specific first)
    const ingredientKeywords: { keyword: string; dbTerms: string[] }[] = [
      { keyword: "niacinamide",   dbTerms: ["niacinamide"] },
      { keyword: "salicylic",     dbTerms: ["salicylic", "bha", "acne"] },
      { keyword: "retinol",       dbTerms: ["retinol", "retinoid"] },
      { keyword: "vitamin c",     dbTerms: ["vitamin c", "ascorbic"] },
      { keyword: "hyaluronic",    dbTerms: ["hyaluronic", "hydration"] },
      { keyword: "ceramide",      dbTerms: ["ceramide", "barrier"] },
      { keyword: "spf",           dbTerms: ["sunscreen", "spf"] },
      { keyword: "sunscreen",     dbTerms: ["sunscreen", "spf"] },
      { keyword: "aha",           dbTerms: ["aha", "glycolic", "lactic", "mandelic"] },
      { keyword: "lactic",        dbTerms: ["lactic", "aha"] },
      { keyword: "mandelic",      dbTerms: ["mandelic", "aha"] },
      { keyword: "glycolic",      dbTerms: ["glycolic", "aha"] },
      { keyword: "caffeine",      dbTerms: ["caffeine", "eye"] },
      { keyword: "peptide",       dbTerms: ["peptide"] },
      { keyword: "azelaic",       dbTerms: ["azelaic"] },
      { keyword: "moisturis",     dbTerms: ["moisturizer", "hydration"] },
      { keyword: "toner",         dbTerms: ["toner"] },
      { keyword: "serum",         dbTerms: ["serum"] },
      { keyword: "cleanser",      dbTerms: ["cleanser", "face wash"] },
    ];

    // Build OR conditions from every matched ingredient keyword
    const matchedTerms = new Set<string>();
    for (const { keyword, dbTerms } of ingredientKeywords) {
      if (adjustmentsText.includes(keyword)) {
        dbTerms.forEach((t) => matchedTerms.add(t));
      }
    }

    // Score-based fallback concern if AI text had no recognisable ingredients
    if (matchedTerms.size === 0) {
      const scores = [
        { name: "barrier",  score: analysisData.barrierScore  || 100 },
        { name: "acne",     score: analysisData.acneScore     || 100 },
        { name: "redness",  score: analysisData.rednessScore  || 100 },
        { name: "oiliness", score: analysisData.oilinessScore || 100 },
      ].sort((a, b) => a.score - b.score);
      const lowest = scores[0];
      if (lowest.score < 85) {
        if (lowest.name === "acne")     matchedTerms.add("acne");
        else if (lowest.name === "redness")  matchedTerms.add("redness");
        else if (lowest.name === "oiliness") matchedTerms.add("oiliness");
        else                                 matchedTerms.add("dryness");
      } else {
        // All scores healthy — recommend maintenance staples
        ["niacinamide", "spf", "sunscreen", "moisturizer"].forEach((t) => matchedTerms.add(t));
      }
    }

    const termList = Array.from(matchedTerms);
    const orConditions = termList.flatMap((term) => [
      { concerns:    { contains: term, mode: "insensitive" as const } },
      { name:        { contains: term, mode: "insensitive" as const } },
      { ingredients: { contains: term, mode: "insensitive" as const } },
    ]);

    let recommendedProducts = await prisma.product.findMany({
      where: { OR: orConditions },
      orderBy: { rating: "desc" },
      take: 10,
      select: {
        asin: true,
        name: true,
        brand: true,
        price: true,
        discount: true,
        imageUrl: true,
        reviewUrl: true,
        rating: true,
        category: true,
        ingredients: true,
      },
    });

    // Exclude products containing ingredients from user's saved Sensitivity Profile
    if (userBlacklist.length > 0) {
      const lowerAvoid = userBlacklist.map((b) => b.toLowerCase());
      recommendedProducts = recommendedProducts.filter((p) => {
        const hay = `${p.name} ${p.ingredients || ""}`.toLowerCase();
        return !lowerAvoid.some((avoid) => hay.includes(avoid));
      });
    }
    if (isNonIndiaCity) {
      const GLOBAL_BRAND_RE = /^(cerave|la roche|bioderma|cetaphil|the ordinary|skin1004|beauty of joseon|cosrx|eucerin|vichy|neutrogena|isdin)/i;
      recommendedProducts = recommendedProducts.filter((p) => GLOBAL_BRAND_RE.test(p.brand));
    }
    recommendedProducts = recommendedProducts.slice(0, 3);

    if (!isNonIndiaCity && recommendedProducts.length < 3) {
      // Ordered fallback: highest-rated products not already in results (still respecting blacklist)
      const existingAsins = new Set(recommendedProducts.map((p) => p.asin));
      let fallbackProducts = await prisma.product.findMany({
        where: { asin: { notIn: Array.from(existingAsins) } },
        orderBy: { rating: "desc" },
        take: 10,
        select: {
          asin: true,
          name: true,
          brand: true,
          price: true,
          discount: true,
          imageUrl: true,
          reviewUrl: true,
          rating: true,
          category: true,
          ingredients: true,
        },
      });
      if (userBlacklist.length > 0) {
        const lowerAvoid = userBlacklist.map((b) => b.toLowerCase());
        fallbackProducts = fallbackProducts.filter((p) => {
          const hay = `${p.name} ${p.ingredients || ""}`.toLowerCase();
          return !lowerAvoid.some((avoid) => hay.includes(avoid));
        });
      }
      recommendedProducts = [
        ...recommendedProducts,
        ...fallbackProducts.slice(0, 3 - recommendedProducts.length),
      ];
    }

    // Strip internal ingredients field from API response if not needed
    const safeRecommendedProducts = recommendedProducts.map(({ ingredients: _ing, ...rest }) => rest);

    // Persist matched products & sensitivity flags inside detailedJson so history & Back button keep them
    analysisData.recommendedProducts = safeRecommendedProducts;
    analysisData.flaggedSensitivities = flaggedSensitivities;

    // Save to Database if user exists
    let savedAnalysis = null;
    if (user) {
      const dbImageUrl = image.startsWith("data:") ? "base64_uploaded_image" : image;
      savedAnalysis = await prisma.faceAnalysis.create({
        data: {
          userId: user.id,
          imageUrl: dbImageUrl,
          barrierScore: analysisData.barrierScore || 50,
          acneScore: analysisData.acneScore || 50,
          rednessScore: analysisData.rednessScore || 50,
          oilinessScore: analysisData.oilinessScore || 50,
          detailedJson: analysisData,
        },
      });

      if (useCredit) {
        await prisma.user.update({
          where: { id: user.id },
          data: { credits: { decrement: 1 } },
        });
      }
    }

    return NextResponse.json({
      status: "success",
      analysis: savedAnalysis || {
        id: `guest_${Date.now()}`,
        imageUrl: image.startsWith("data:") ? "base64_uploaded_image" : image,
        barrierScore: analysisData.barrierScore || 50,
        acneScore: analysisData.acneScore || 50,
        rednessScore: analysisData.rednessScore || 50,
        oilinessScore: analysisData.oilinessScore || 50,
        detailedJson: analysisData,
        createdAt: new Date().toISOString(),
      },
      recommendedProducts: safeRecommendedProducts,
      climateContext,
      previousScores: previousScan
        ? {
            barrierScore: previousScan.barrierScore,
            acneScore: previousScan.acneScore,
            rednessScore: previousScan.rednessScore,
            oilinessScore: previousScan.oilinessScore,
            createdAt: previousScan.createdAt.toISOString(),
          }
        : null,
      deltas,
      flaggedSensitivities,
      isGuest: !user,
      freeScanUsedToday: !user?.isAdmin,
    });
  } catch (error: any) {
    console.error("AI Analysis API Error:", error);
    const msg = String(error?.message || "");
    const isOverloaded = msg.includes("503") || msg.includes("429") || msg.toLowerCase().includes("high demand") || msg.toLowerCase().includes("unavailable");
    return NextResponse.json(
      {
        error: isOverloaded
          ? "Our AI skin scanner is experiencing high demand right now. Please try again in a few seconds."
          : "Unable to analyze this photo right now. Please try again with a clear, well-lit photo.",
      },
      { status: isOverloaded ? 503 : 500 }
    );
  }
}
