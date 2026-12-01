import { z } from "zod";

export const ISLCueSchema = z.enum([
  "plain",
  "greet",
  "wh",
  "polar",
  "negative",
]);
// $NAME spells automatically; $UNKNOWN requires the existing explicit spelling option.
const spellingGlosses = ["$NAME", "$UNKNOWN"] as const;
const unitSchema = z.union([
  z
    .object({
      gloss: z
        .string()
        .min(1)
        .max(80)
        .refine((id) => !spellingGlosses.some((reserved) => id === reserved)),
      text: z.null(),
    })
    .strict(),
  z
    .object({
      gloss: z.enum(spellingGlosses),
      text: z.string().trim().min(1).max(6000),
    })
    .strict(),
]);
export const ISLPlanSchema = z
  .object({
    clauses: z
      .array(
        z
          .object({
            text: z.string().trim().min(1).max(6000),
            cue: ISLCueSchema,
            units: z.array(unitSchema).min(1).max(128),
          })
          .strict(),
      )
      .min(1)
      .max(64),
  })
  .strict();
export type ISLPlan = z.infer<typeof ISLPlanSchema>;

// Responses API's strict JSON Schema uses the actual playable IDs for this request.
export function planFormat(ids: string[]) {
  return {
    type: "json_schema",
    name: "isl_gloss_plan",
    strict: true,
    schema: {
      type: "object",
      additionalProperties: false,
      required: ["clauses"],
      properties: {
        clauses: {
          type: "array",
          minItems: 1,
          maxItems: 64,
          items: {
            type: "object",
            additionalProperties: false,
            required: ["text", "cue", "units"],
            properties: {
              text: { type: "string", minLength: 1, maxLength: 6000 },
              cue: { type: "string", enum: ISLCueSchema.options },
              units: {
                type: "array",
                minItems: 1,
                maxItems: 128,
                items: {
                  anyOf: [
                    {
                      type: "object",
                      additionalProperties: false,
                      required: ["gloss", "text"],
                      properties: {
                        gloss: { type: "string", enum: ids },
                        text: { type: "null" },
                      },
                    },
                    {
                      type: "object",
                      additionalProperties: false,
                      required: ["gloss", "text"],
                      properties: {
                        gloss: { type: "string", enum: [...spellingGlosses] },
                        text: { type: "string", minLength: 1, maxLength: 6000 },
                      },
                    },
                  ],
                },
              },
            },
          },
        },
      },
    },
  };
}
