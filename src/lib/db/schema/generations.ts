import { pgTable, uuid, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { contents, channelEnum } from "./contents";

export const generations = pgTable("generations", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull(),
  contentId: uuid("content_id").references(() => contents.id),

  channel: channelEnum("channel").notNull(),
  theme: text("theme").notNull(),
  systemPrompt: text("system_prompt").notNull(),
  userPrompt: text("user_prompt").notNull(),

  rawResponse: text("raw_response"),
  inputTokens: integer("input_tokens"),
  outputTokens: integer("output_tokens"),
  durationMs: integer("duration_ms"),

  errorMessage: text("error_message"),
  isSuccess: boolean("is_success").notNull().default(true),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});
