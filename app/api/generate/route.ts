import { NextResponse } from "next/server";
import { getAnthropicClient, DEFAULT_MODEL } from "@/lib/anthropic";
import { loadSystemPrompt } from "@/lib/prompt-loader";

export const runtime = "nodejs";
export const maxDuration = 60;

type Body = {
  prompt: string;
  imageBase64?: string;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { prompt, imageBase64 } = body;
  if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  if (prompt.length > 4000) {
    return NextResponse.json(
      { error: "Prompt is too long (max 4000 characters)" },
      { status: 400 }
    );
  }

  const client = getAnthropicClient();
  if (!client) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not configured on the server" },
      { status: 500 }
    );
  }

  const systemPrompt = await loadSystemPrompt();

  const userContent: Array<
    | { type: "text"; text: string }
    | {
        type: "image";
        source: { type: "base64"; media_type: string; data: string };
      }
  > = [];

  if (imageBase64) {
    // Expect a data URL like "data:image/png;base64,...."
    const match = imageBase64.match(/^data:(image\/[a-zA-Z+.-]+);base64,(.+)$/);
    if (match) {
      userContent.push({
        type: "image",
        source: {
          type: "base64",
          media_type: match[1],
          data: match[2],
        },
      });
    }
  }

  userContent.push({ type: "text", text: prompt });

  try {
    const response = await client.messages.create({
      model: process.env.ANTHROPIC_MODEL || DEFAULT_MODEL,
      max_tokens: 8000,
      system: systemPrompt,
      messages: [{ role: "user", content: userContent }],
    });

    const text = response.content
      .filter((block): block is { type: "text"; text: string } => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    return NextResponse.json({ content: text });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to call Anthropic API";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
