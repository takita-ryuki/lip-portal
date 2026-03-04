import { NextRequest } from "next/server";
import { streamGenerate } from "@/lib/ai/generate";
import { generateSchema } from "@/lib/ai/validation";
import { createContent, createGeneration } from "@/lib/db/mutations/contents";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = generateSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { channel, theme } = parsed.data;
    // MVP: 固定ユーザーID（Better Auth統合後に差し替え）
    const userId = "demo-user";

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of streamGenerate(channel, theme)) {
            if (event.type === "text") {
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ type: "text", text: event.text })}\n\n`)
              );
            } else if (event.type === "done") {
              // DB保存
              const content = await createContent({
                userId,
                channel,
                theme,
                body: event.fullText,
                characterCount: event.fullText.length,
                metadata: {
                  model: "claude-sonnet-4-20250514",
                  promptVersion: "v1",
                  tokensUsed: event.inputTokens + event.outputTokens,
                },
              });

              await createGeneration({
                userId,
                contentId: content.id,
                channel,
                theme,
                systemPrompt: event.systemPrompt,
                userPrompt: event.userPrompt,
                rawResponse: event.fullText,
                inputTokens: event.inputTokens,
                outputTokens: event.outputTokens,
                durationMs: event.durationMs,
                isSuccess: true,
              });

              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({
                    type: "done",
                    contentId: content.id,
                    characterCount: event.fullText.length,
                    inputTokens: event.inputTokens,
                    outputTokens: event.outputTokens,
                    durationMs: event.durationMs,
                  })}\n\n`
                )
              );
            }
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "生成に失敗しました";

          // エラーログを保存
          await createGeneration({
            userId,
            channel,
            theme,
            systemPrompt: "",
            userPrompt: "",
            errorMessage,
            isSuccess: false,
          });

          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ type: "error", error: errorMessage })}\n\n`)
          );
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch {
    return Response.json({ error: "リクエストの処理に失敗しました" }, { status: 500 });
  }
}
