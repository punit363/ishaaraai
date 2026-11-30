import { z } from "zod";

export const GlossTokenSchema = z.object({
  gloss: z.string().min(1),
  caption: z.string().optional(),
  cue: z.enum(["plain", "greet", "wh", "polar", "negative"]).optional(),
  start: z.number().nonnegative(),
  duration: z.number().positive(),
});
export type GlossToken = z.infer<typeof GlossTokenSchema>;

export const TranslationInputSchema = z.object({
  transcript: z.string().max(6000).optional(),
  audioBase64: z.string().max(16_000_000).optional(),
  mimeType: z.string().max(200).optional(),
});
export type TranslationInput = z.infer<typeof TranslationInputSchema>;

export const TranslationResultSchema = z.object({
  transcript: z.string(),
  gloss: z.array(GlossTokenSchema),
  unsupportedText: z.array(z.string()),
  spellings: z
    .array(
      z.object({
        index: z.number().int(),
        original: z.string(),
        latin: z.string(),
        kind: z.enum(["name", "term"]),
      }),
    )
    .optional(),
  source: z.enum(["groq", "gemini", "local-fallback"]),
});
export type TranslationResult = z.infer<typeof TranslationResultSchema>;
