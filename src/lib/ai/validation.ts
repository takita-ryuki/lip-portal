import { z } from "zod";

export const generateSchema = z.object({
  channel: z.enum(["x_post", "note_short", "note_long"]),
  theme: z.string().min(1, "テーマを入力してください").max(500, "テーマは500文字以内で入力してください"),
});

export type GenerateInput = z.infer<typeof generateSchema>;
