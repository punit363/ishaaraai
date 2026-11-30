import { afterEach, beforeEach, it, expect, vi } from "vitest";
import { POST } from "./route";
import { targets } from "@/lib/isl/catalog";
import { readFile, writeFile, rename } from "node:fs/promises";

vi.mock("node:fs/promises", () => ({
  readFile: vi.fn(),
  writeFile: vi.fn(),
  rename: vi.fn(),
}));
const observation = {
  revision: targets.NAME!.revision,
  status: "needs changes",
  source: targets.NAME!.source,
  variant: "test variant",
  note: "Test observation",
};
function request(
  body: unknown,
  origin = "http://localhost:3000",
  host = "localhost:3000",
) {
  return new Request("http://localhost:3000/api/dev/isl-review", {
    method: "POST",
    headers: { origin, host, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}
beforeEach(() => {
  vi.stubEnv("NODE_ENV", "development");
  vi.mocked(readFile).mockResolvedValue("{}");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});
it("persists a real review to the versioned store atomically", async () => {
  const res = await POST(
    request({ id: "NAME", decision: observation, previous: null }),
  );
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ NAME: observation });
  expect(writeFile).toHaveBeenCalledOnce();
  expect(rename).toHaveBeenCalledOnce();
});
it("rejects stale draft revisions and a conflicting edit", async () => {
  expect(
    (
      await POST(
        request({
          id: "NAME",
          decision: { ...observation, revision: "old" },
          previous: null,
        }),
      )
    ).status,
  ).toBe(409);
  vi.mocked(readFile).mockResolvedValue(JSON.stringify({ NAME: observation }));
  expect(
    (await POST(request({ id: "NAME", decision: observation, previous: null })))
      .status,
  ).toBe(409);
  expect(writeFile).not.toHaveBeenCalled();
});
it("only accepts local, same-origin development decisions", async () => {
  expect((await POST(request({}, "https://other.example"))).status).toBe(403);
  expect(
    (await POST(request({}, "https://other.example", "other.example"))).status,
  ).toBe(404);
  vi.stubEnv("NODE_ENV", "production");
  expect(
    (await POST(request({ id: "NAME", decision: observation, previous: null })))
      .status,
  ).toBe(404);
  expect(writeFile).not.toHaveBeenCalled();
});
