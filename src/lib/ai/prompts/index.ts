import { SYSTEM_PROMPT } from "./system";
import { buildXPostPrompt } from "./x-post";
import { buildNoteShortPrompt } from "./note-short";
import { buildNoteLongPrompt } from "./note-long";

export type Channel = "x_post" | "note_short" | "note_long";

export function buildPrompt(channel: Channel, theme: string) {
  const userPromptBuilders: Record<Channel, (theme: string) => string> = {
    x_post: buildXPostPrompt,
    note_short: buildNoteShortPrompt,
    note_long: buildNoteLongPrompt,
  };

  return {
    systemPrompt: SYSTEM_PROMPT,
    userPrompt: userPromptBuilders[channel](theme),
  };
}

export { SYSTEM_PROMPT };
