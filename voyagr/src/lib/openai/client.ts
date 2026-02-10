import OpenAI from "openai";

let openaiClient: OpenAI | null = null;

export function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error(
        "Missing OpenAI API key. Set OPENAI_API_KEY in .env.local"
      );
    }

    openaiClient = new OpenAI({ apiKey });
  }

  return openaiClient;
}
