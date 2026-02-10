import { NextRequest, NextResponse } from "next/server";
import { parseUserRequest } from "@/lib/openai/parseRequest";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body;

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "A travel query is required." },
        { status: 400 }
      );
    }

    const { preferences, clarifications } = await parseUserRequest(query.trim());

    return NextResponse.json({
      success: true,
      preferences,
      clarifications,
    });
  } catch (error) {
    console.error("[parse-request] Error:", error);

    const message =
      error instanceof Error ? error.message : "Failed to parse travel request";

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
