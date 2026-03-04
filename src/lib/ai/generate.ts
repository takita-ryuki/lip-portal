import Anthropic from "@anthropic-ai/sdk";
import { buildPrompt, type Channel } from "./prompts";
import { getDemoResponse } from "./demo";

const isDemo = !process.env.ANTHROPIC_API_KEY;

export async function* streamGenerate(channel: Channel, theme: string) {
  const { systemPrompt, userPrompt } = buildPrompt(channel, theme);
  const startTime = Date.now();

  if (isDemo) {
    yield* streamDemo(channel, theme, systemPrompt, userPrompt, startTime);
    return;
  }

  const anthropic = new Anthropic();
  const stream = anthropic.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: channel === "x_post" ? 256 : channel === "note_short" ? 2048 : 4096,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  let fullText = "";

  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
      fullText += event.delta.text;
      yield { type: "text" as const, text: event.delta.text };
    }
  }

  const finalMessage = await stream.finalMessage();

  yield {
    type: "done" as const,
    fullText,
    inputTokens: finalMessage.usage.input_tokens,
    outputTokens: finalMessage.usage.output_tokens,
    durationMs: Date.now() - startTime,
    systemPrompt,
    userPrompt,
  };
}

async function* streamDemo(
  channel: Channel,
  theme: string,
  systemPrompt: string,
  userPrompt: string,
  startTime: number
) {
  const demoText = getDemoResponse(channel, theme);
  const chunks: string[] = [];
  for (let i = 0; i < demoText.length; i += 8) {
    chunks.push(demoText.slice(i, i + 8));
  }

  for (const chunk of chunks) {
    await new Promise((r) => setTimeout(r, 30));
    yield { type: "text" as const, text: chunk };
  }

  yield {
    type: "done" as const,
    fullText: demoText,
    inputTokens: 150,
    outputTokens: demoText.length,
    durationMs: Date.now() - startTime,
    systemPrompt,
    userPrompt,
  };
}
