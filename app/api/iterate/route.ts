import { NextResponse } from "next/server";
import { getAnthropicClient, DEFAULT_MODEL } from "@/lib/anthropic";
import { loadSystemPrompt } from "@/lib/prompt-loader";

export const runtime = "nodejs";
export const maxDuration = 60;

type Body = {
  previousCode: string;
  originalPrompt: string;
  refinement: string;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { previousCode, originalPrompt, refinement } = body;
  if (!previousCode || !refinement) {
    return NextResponse.json(
      { error: "previousCode and refinement are required" },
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

  const messages = [
    {
      role: "user" as const,
      content: `Original request: ${originalPrompt}`,
    },
    {
      role: "assistant" as const,
      content: `\`\`\`jsx\n${previousCode}\n\`\`\``,
    },
    {
      role: "user" as const,
      content: `Refinement: ${refinement}\n\nReturn the full updated artifact, preserving everything that's working and changing only what I asked.`,
    },
  ];

  try {
    const response = await client.messages.create({
      model: process.env.ANTHROPIC_MODEL || DEFAULT_MODEL,
      max_tokens: 8000,
      system: systemPrompt,
      messages,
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
