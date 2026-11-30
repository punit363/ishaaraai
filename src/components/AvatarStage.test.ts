import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { AvatarStage } from "./AvatarStage";
import type { QueueItem } from "@/lib/translation/queue";

it("starts a fully supported phrase without asking for confirmation", () => {
  const html = renderToStaticMarkup(
    createElement(AvatarStage, {
      item: {
        id: "voice-2",
        status: "ready",
        input: { transcript: "Hello" },
        transcript: "Hello",
        result: {
          transcript: "Hello",
          source: "local-fallback",
          gloss: [{ gloss: "ISL:GREET", start: 0, duration: 1 }],
          unsupportedText: [],
        },
      },
      onProgress: vi.fn(),
      onFinished: vi.fn(),
      onSkip: vi.fn(),
    }),
  );
  expect(html).not.toContain("Review before playback");
  expect(html).not.toContain("Play signing sequence");
  expect(html).toMatch(/<button[^>]*>Pause<\/button>/);
});

it.each(["partial", "name"])(
  "starts a %s translation automatically without an omission notice",
  (kind) => {
    const item: QueueItem = {
      id: "voice-1",
      status: "ready",
      input: { transcript: "Hello Sara" },
      transcript: "Hello Sara",
      result: {
        transcript: "Hello Sara",
        source: "local-fallback",
        gloss: [
          { gloss: "ISL:GREET", caption: "Namaste", start: 0, duration: 1 },
        ],
        unsupportedText: kind === "partial" ? ["Sara"] : [],
        spellings:
          kind === "name"
            ? [{ index: 0, original: "Sara", latin: "SARA", kind: "name" }]
            : [],
      },
    };
    const html = renderToStaticMarkup(
      createElement(AvatarStage, {
        item,
        onProgress: vi.fn(),
        onFinished: vi.fn(),
        onSkip: vi.fn(),
      }),
    );
    expect(html).not.toContain("Review before playback");
    expect(html).not.toContain("Play signing sequence");
    expect(html).toMatch(/<button[^>]*>Pause<\/button>/);
    expect(html).not.toContain("Partial translation");
    expect(html).not.toContain("<mark>");
    expect(html).not.toContain("coverage-notice");
  },
);
