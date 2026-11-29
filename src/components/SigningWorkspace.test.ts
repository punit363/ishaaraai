import { expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SigningWorkspace } from "./SigningWorkspace";

// A permission request or FileReader callback can still be pending when history,
// draft, and isListening are empty. Clear must remain available in that state.
it("keeps Clear session available before capture has produced any content", () => {
  const html = renderToStaticMarkup(createElement(SigningWorkspace));
  const clear =
    /<button[^>]*>[^<]*(?:<svg[\s\S]*?<\/svg>)?\s*Clear session<\/button>/.exec(
      html,
    )?.[0];
  expect(clear).toBeDefined();
  expect(clear).not.toContain("disabled");
});
