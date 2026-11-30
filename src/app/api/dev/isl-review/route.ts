import { readFile, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { decisionSchema, targets, type Decisions } from "@/lib/isl/catalog";

const file = join(process.cwd(), "src", "lib", "isl", "decisions.json");
export const dynamic = "force-dynamic";
function localDevelopment(url: URL) {
  return (
    process.env.NODE_ENV === "development" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
  );
}
const update = z
  .object({
    id: z.string().max(80),
    decision: decisionSchema,
    previous: decisionSchema.nullable(),
  })
  .strict();
let pending = Promise.resolve();
async function readDecisions() {
  return JSON.parse(await readFile(file, "utf8")) as Decisions;
}
export async function POST(req: Request) {
  const url = new URL(req.url);
  if (
    !localDevelopment(url) ||
    !/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(
      req.headers.get("host") ?? "",
    )
  )
    return new Response(null, { status: 404 });
  if (
    req.headers.get("origin") !==
      url.protocol + "//" + req.headers.get("host") ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return new Response(null, { status: 403 });
  const data = update.safeParse(await req.json().catch(() => null));
  if (!data.success) return new Response(null, { status: 400 });
  const { id, decision, previous } = data.data;
  if (
    !Object.hasOwn(targets, id) ||
    decision.revision !== targets[id]!.revision
  )
    return new Response(null, { status: 409 });
  const task = pending.then(async () => {
    const all = await readDecisions();
    if (JSON.stringify(all[id] ?? null) !== JSON.stringify(previous))
      return new Response(null, { status: 409 });
    all[id] = decision;
    const tmp = file + "." + randomUUID() + ".tmp";
    await writeFile(tmp, JSON.stringify(all, null, 2) + "\n", "utf8");
    await rename(tmp, file);
    return Response.json(all);
  });
  pending = task.then(
    () => undefined,
    () => undefined,
  );
  return task;
}
