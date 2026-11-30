import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import type * as ISLCatalog from "@/lib/isl/catalog";

vi.mock("@/lib/isl/catalog", async (importOriginal) => ({
  ...(await importOriginal<typeof ISLCatalog>()),
  eligibleForPlayback: vi.fn(() => false),
}));

import { LandingPage } from "./LandingPage";

it("keeps the greeting-question examples unavailable until their motion and interpretation are checked", () => {
  const html = renderToStaticMarkup(createElement(LandingPage));
  const buttons = html.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) ?? [];
  for (const text of ["Hello, how are you?", "नमस्ते, आप कैसे हैं?"]) {
    const button = buttons.find((element) => element.includes(text));
    expect(button).toBeDefined();
    expect(button).toContain("disabled");
    expect(button).toContain("Awaiting reference check");
  }
});
