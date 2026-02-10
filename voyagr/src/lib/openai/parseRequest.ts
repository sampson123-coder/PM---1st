import { getOpenAIClient } from "./client";
import { getParseRequestPrompt } from "./prompts";
import { TravelPreferences } from "@/types/travel";

export async function parseUserRequest(
  query: string
): Promise<{ preferences: TravelPreferences; clarifications: string[] }> {
  const openai = getOpenAIClient();
  const currentDate = new Date().toISOString().split("T")[0];

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_tokens: 1000,
    messages: [
      { role: "system", content: getParseRequestPrompt(currentDate) },
      { role: "user", content: query },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("No response from OpenAI when parsing request");
  }

  const parsed = JSON.parse(content) as TravelPreferences;

  // Build clarifications list
  const clarifications: string[] = [];
  if (!parsed.flights.originCity) {
    clarifications.push("Where will you be flying from?");
  }

  return { preferences: parsed, clarifications };
}
