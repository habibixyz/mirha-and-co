import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redisCache } from "@/lib/redis";
import { generateWithRetry } from "@/lib/ai";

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
    const { image } = await req.json();
    if (!image || typeof image !== "string") {
      return NextResponse.json({ error: "Single image string is required for analysis." }, { status: 400 });
    }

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

    const prompt = `
    You are an expert dermatological AI skin analysis tool for Mirha & Co., an advanced skincare intelligence platform.
    Analyze the uploaded user selfie with high diagnostic precision and return a strictly formatted JSON response detailing their skin condition.
    
    Please analyze and evaluate:
    1. Moisture barrier health (hydration level, trans-epidermal water loss, presence of flaking, dry patches).
    2. Acne/congestion (comedones, whiteheads, blackheads, pustules, papules, active breakout areas, and clogged pores).
    3. Redness/sensitivity (capillary visibility, inflammation, irritation, skin flushing, or potential rosacea-like symptoms).
    4. Sebum/oiliness levels (T-zone shine, sebaceous activity, hyper-secretion).

    Scoring Rubric (assign a score from 0 to 100 for each category where a higher score represents BETTER/HEALTHIER condition):
    - 85-100: Excellent (optimal balance, clear skin, strong barrier, minimal irritation).
    - 70-84: Good (minor concerns, occasional breakouts, mild flaking or shine).
    - 50-69: Moderate Concerns (visible congestion, localized redness, flaky patches, or noticeable excess oil).
    - 0-49: High Attention Required (active inflamed breakouts, severe barrier compromise, intense redness/irritation, or extreme sebum overproduction).

    Provide:
    - "summary": A detailed, clinical-grade synthesis (3-4 sentences) outlining the main observations, skin type classification, and overall condition. Keep the tone professional, authoritative, yet warm and encouraging.
    - "concerns": A list of 2-4 highly specific observed concerns (e.g., "Mild redness around the nasal folds", "Congestion on the forehead", "Dehydrated cheeks").
    - "routineAdjustments": A list of 3 specific, actionable product adjustments or active ingredient recommendations (e.g., "Introduce a 2% Salicylic Acid (BHA) toner 2 nights a week to clear forehead comedones", "Apply a ceramide-rich barrier repair cream in your PM routine to soothe cheek redness", "Use a daily broad-spectrum SPF 50 sunscreen to prevent UV-induced redness"). Specify the active ingredients, concentration if applicable, and recommended application time (AM/PM).
    - "agentWelcomeMessage": A warm, personalized introduction from "Mirha", your virtual skincare consultant, summarizing the key finding and inviting the user to ask questions (e.g., "Hi! I'm Mirha, your skincare guide. I've finished analyzing your scan and noticed some mild redness around the cheeks along with forehead congestion. Would you like me to help you design a daily routine with Ceramides and BHA to address these areas?").

    Return ONLY a JSON object with this exact structure:
    {
      "barrierScore": 85,
      "acneScore": 90,
      "rednessScore": 95,
      "oilinessScore": 80,
      "summary": "Your skin displays...",
      "concerns": ["Concern 1", "Concern 2"],
      "routineAdjustments": ["Adjustment 1", "Adjustment 2"],
      "agentWelcomeMessage": "Greeting message..."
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
    
    let analysisData;
    try {
      analysisData = JSON.parse(cleanText);
    } catch (parseErr) {
      console.error("Gemini failed to return valid JSON. Raw response:", responseText);
      return NextResponse.json({ error: "Failed to parse skin analysis report" }, { status: 500 });
    }

    // Record the free weekly scan rate limit usage in Redis (7-day TTL)
    await redisCache.set(ipScanKey, "1", { ex: SEVEN_DAYS_SECS });
    await redisCache.set(userScanKey, "1", { ex: SEVEN_DAYS_SECS });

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
      take: 3,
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
      },
    });

    if (recommendedProducts.length < 3) {
      // Ordered fallback: highest-rated products not already in results
      const existingAsins = new Set(recommendedProducts.map((p) => p.asin));
      const fallbackProducts = await prisma.product.findMany({
        where: { asin: { notIn: Array.from(existingAsins) } },
        orderBy: { rating: "desc" },
        take: 3 - recommendedProducts.length,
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
        },
      });
      recommendedProducts = [...recommendedProducts, ...fallbackProducts];
    }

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
      recommendedProducts,
      isGuest: !user,
      freeScanUsedToday: true,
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
