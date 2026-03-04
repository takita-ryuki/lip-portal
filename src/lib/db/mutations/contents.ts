import { eq } from "drizzle-orm";
import { db } from "..";
import { contents } from "../schema";
import { generations } from "../schema";

export async function createContent(data: {
  userId: string;
  channel: "x_post" | "note_short" | "note_long";
  theme: string;
  body: string;
  title?: string;
  hashtags?: string[];
  characterCount?: number;
  metadata?: { model: string; promptVersion: string; tokensUsed: number };
}) {
  const result = await db.insert(contents).values(data).returning();
  return result[0];
}

export async function createGeneration(data: {
  userId: string;
  contentId?: string;
  channel: "x_post" | "note_short" | "note_long";
  theme: string;
  systemPrompt: string;
  userPrompt: string;
  rawResponse?: string;
  inputTokens?: number;
  outputTokens?: number;
  durationMs?: number;
  errorMessage?: string;
  isSuccess?: boolean;
}) {
  const result = await db.insert(generations).values(data).returning();
  return result[0];
}

export async function updateContent(
  id: string,
  data: Partial<{
    status: "draft" | "edited" | "copied" | "published" | "archived";
    body: string;
    bodyEdited: string;
    title: string;
    isFavorite: boolean;
  }>
) {
  const result = await db
    .update(contents)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(contents.id, id))
    .returning();
  return result[0];
}

export async function softDeleteContent(id: string) {
  const result = await db
    .update(contents)
    .set({ deletedAt: new Date() })
    .where(eq(contents.id, id))
    .returning();
  return result[0];
}
