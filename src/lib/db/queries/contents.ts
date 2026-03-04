import { eq, desc, isNull, and, ilike, or, sql } from "drizzle-orm";
import { db } from "..";
import { contents } from "../schema";

export async function getContents(options?: {
  channel?: "x_post" | "note_short" | "note_long";
  search?: string;
  limit?: number;
  offset?: number;
}) {
  const conditions = [isNull(contents.deletedAt)];

  if (options?.channel) {
    conditions.push(eq(contents.channel, options.channel));
  }

  if (options?.search) {
    conditions.push(
      or(
        ilike(contents.theme, `%${options.search}%`),
        ilike(contents.body, `%${options.search}%`),
        ilike(contents.title, `%${options.search}%`)
      )!
    );
  }

  return db
    .select()
    .from(contents)
    .where(and(...conditions))
    .orderBy(desc(contents.createdAt))
    .limit(options?.limit ?? 50)
    .offset(options?.offset ?? 0);
}

export async function getContentById(id: string) {
  const result = await db
    .select()
    .from(contents)
    .where(and(eq(contents.id, id), isNull(contents.deletedAt)));
  return result[0] ?? null;
}

export async function getRecentContents(limit = 5) {
  return db
    .select()
    .from(contents)
    .where(isNull(contents.deletedAt))
    .orderBy(desc(contents.createdAt))
    .limit(limit);
}

export async function getContentStats() {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const allContents = await db
    .select()
    .from(contents)
    .where(isNull(contents.deletedAt));

  const monthlyContents = allContents.filter(
    (c) => c.createdAt >= startOfMonth
  );

  return {
    total: allContents.length,
    monthly: monthlyContents.length,
    xPosts: allContents.filter((c) => c.channel === "x_post").length,
    noteArticles: allContents.filter(
      (c) => c.channel === "note_short" || c.channel === "note_long"
    ).length,
    copied: allContents.filter((c) => c.status === "copied").length,
  };
}
