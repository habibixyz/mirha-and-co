import { NextRequest, NextResponse } from "next/server";
import { runWeatherGuardAgent } from "@/lib/agents/weatherGuardAgent";
import { redisRateLimit, getClientIp } from "@/lib/redisRateLimit";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (await redisRateLimit(`rl:agent-weather:${ip}`, 20, 60)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { city = "London" } = body;

    const alert = await runWeatherGuardAgent(city);

    return NextResponse.json({
      success: true,
      agentName: "Daily Weather Guard Agent v1.0",
      alert,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Weather Guard Agent execution failed" },
      { status: 500 }
    );
  }
}
