import { NextResponse } from "next/server";

export async function GET() {
  const hasOpenAI = !!process.env.OPENAI_API_KEY;
  const hasAmadeus =
    !!process.env.AMADEUS_CLIENT_ID && !!process.env.AMADEUS_CLIENT_SECRET;

  return NextResponse.json({
    status: hasOpenAI && hasAmadeus ? "healthy" : "degraded",
    timestamp: new Date().toISOString(),
    services: {
      openai: hasOpenAI ? "configured" : "missing",
      amadeus: hasAmadeus ? "configured" : "missing",
    },
  });
}
