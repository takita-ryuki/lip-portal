import { pgTable, uuid, text, timestamp, integer, jsonb, boolean, pgEnum } from "drizzle-orm/pg-core";

export const channelEnum = pgEnum("channel", [
  "x_post",
  "note_short",
  "note_long",
]);

export const contentStatusEnum = pgEnum("content_status", [
  "draft",
  "edited",
  "copied",
  "published",
  "archived",
]);

export const contents = pgTable("contents", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull(),

  channel: channelEnum("channel").notNull(),
  status: contentStatusEnum("status").notNull().default("draft"),
  theme: text("theme").notNull(),
  title: text("title"),
  body: text("body").notNull(),
  bodyEdited: text("body_edited"),

  hashtags: text("hashtags").array(),
  characterCount: integer("character_count"),
  metadata: jsonb("metadata").$type<{
    model: string;
    promptVersion: string;
    tokensUsed: number;
  }>(),

  isFavorite: boolean("is_favorite").notNull().default(false),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});
