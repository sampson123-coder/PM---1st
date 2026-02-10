import { NextRequest, NextResponse } from "next/server";
import { orchestrateTrips } from "@/lib/tripOrchestrator";

export const maxDuration = 60; // Allow up to 60s for Vercel

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, variation = 0 } = body;

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "A travel query is required." },
        { status: 400 }
      );
    }

    if (query.trim().length < 5) {
      return NextResponse.json(
        { success: false, error: "Please describe your ideal trip in more detail." },
        { status: 400 }
      );
    }

    const result = await orchestrateTrips(query.trim(), variation);

    return NextResponse.json({
      success: true,
      trips: result.trips,
      metadata: {
        generatedAt: new Date().toISOString(),
        variation,
        destinations: result.destinations,
      },
    });
  } catch (error) {
    console.error("[generate-trips] Error:", error);

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    // Detect specific API errors for better user feedback
    if (message.includes("Missing Amadeus") || message.includes("Missing OpenAI")) {
      return NextResponse.json(
        { success: false, error: "Service configuration error. Please check API keys." },
        { status: 503 }
      );
    }

    if (message.includes("rate limit") || message.includes("429")) {
      return NextResponse.json(
        { success: false, error: "We're getting a lot of requests right now. Please try again in a moment." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
