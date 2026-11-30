"use client";
import { spellingCaption } from "@/lib/isl/catalog";
import { useState } from "react";
import { translateISL, type SpellingEdits } from "@/lib/isl/translate";
import { compileISLPlan } from "@/lib/isl/plan";
import type { TranslationResult } from "@/lib/translation/schema";

export function SpellingEditor({
  result,
  onApply,
}: {
  result: TranslationResult;
  onApply: (result: TranslationResult) => void;
}) {
  const [edits, setEdits] = useState<SpellingEdits>({});
  const [applied, setApplied] = useState<SpellingEdits>({});
  if (!result.spellings?.length) return null;
  return (
    <details className="spelling-editor">
      <summary>Spelling options</summary>
      {result.spellings.map((s) => {
        const value = edits[s.index] ?? s.latin;
        return (
          <form
            key={s.index}
            onSubmit={(e) => {
              e.preventDefault();
              const next = { ...applied, [s.index]: value };
              setApplied(next);
              onApply(
                result.plan
                  ? compileISLPlan(result.transcript, result.plan, next)
                  : translateISL(result.transcript, next),
              );
            }}
          >
            <label>
              {s.kind === "name" ? "Name spelling" : "Fingerspell term"} ·{" "}
              {s.original}
              <input
                value={value}
                maxLength={64}
                pattern="[A-Z]+( [A-Z]+)*"
                required
                autoComplete="off"
                onChange={(e) =>
                  setEdits({
                    ...edits,
                    [s.index]: e.target.value.toUpperCase(),
                  })
                }
              />
            </label>
            <span>{spellingCaption(value)}</span>
            <button className="quiet-button" type="submit">
              {s.kind === "name" ? "Apply spelling" : "Use fingerspelling"}
            </button>
          </form>
        );
      })}
    </details>
  );
}
