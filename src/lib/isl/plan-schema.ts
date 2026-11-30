import { z } from "zod";

export const ISLCueSchema = z.enum([
  "plain",
  "greet",
  "wh",
  "polar",
  "negative",
]);
// $NAME spells automatically; $UNKNOWN requires the existing explicit spelling option.
export const ISLPlanSchema = z
  .object({
    clauses: z
      .array(
        z
          .object({
            text: z.string().trim().min(1).max(6000),
            cue: ISLCueSchema,
            units: z
              .array(
                z
                  .object({
                    gloss: z.string().min(1).max(80),
                    text: z.string().trim().min(1).max(6000).nullable(),
                  })
                  .strict(),
              )
              .min(1)
              .max(128),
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
                  type: "object",
                  additionalProperties: false,
                  required: ["gloss", "text"],
                  properties: {
                    gloss: {
                      type: "string",
                      enum: [...ids, "$NAME", "$UNKNOWN"],
                    },
                    text: { type: ["string", "null"] },
                  },
                },
              },
            },
          },
        },
      },
    },
  };
}
