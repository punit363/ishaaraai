import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "./route";
import { TranslationResultSchema } from "@/lib/translation/schema";

// Fresh installations omit every sign until individual references are checked.
vi.mock("@/lib/isl/decisions.json", () => ({ default: {} }));

function request(body: unknown, signal?: AbortSignal) {
  return new Request("http://localhost/api/voice-turn", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
}
describe("voice to ISL vocabulary API", () => {
  beforeEach(() => {
    vi.stubEnv("GROQ_API_KEY", "");
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("OPENAI_API_KEY", "");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  it("reports cloud availability without exposing keys", async () => {
    expect(await GET().json()).toEqual({
      cloudAudioAvailable: false,
      glossPlanningAvailable: false,
    });
    vi.stubEnv("GROQ_API_KEY", "secret");
    expect(await GET().json()).toEqual({
      cloudAudioAvailable: true,
      glossPlanningAvailable: false,
    });
  });
  it("maps text locally even when cloud providers are configured", async () => {
    vi.stubEnv("GROQ_API_KEY", "secret");
    vi.stubEnv("GEMINI_API_KEY", "secret");
    const network = vi.fn();
    vi.stubGlobal("fetch", network);
    const result = TranslationResultSchema.parse(
      await (await POST(request({ transcript: "Hello こんにちは" }))).json(),
    );
    expect(result.transcript).toBe("Hello こんにちは");
    expect(result.unsupportedText).toEqual(["Hello", "こんにちは"]);
    expect(result.gloss).toEqual([]);
    expect(result.source).toBe("local-fallback");
    expect(network).not.toHaveBeenCalled();
  });
  it("rejects missing, blank, oversized and malformed input", async () => {
    for (const body of [
      {},
      { transcript: "  " },
      { transcript: "a".repeat(6001) },
      { transcript: 12 },
    ])
      expect((await POST(request(body))).status).toBe(400);
    expect(
      (
        await POST(
          new Request("http://localhost", { method: "POST", body: "{" }),
        )
      ).status,
    ).toBe(400);
  });
  it("explains audio mode without keys", async () => {
    const res = await POST(request({ audioBase64: "QUJD" }));
    expect(res.status).toBe(400);
    expect(JSON.stringify(await res.json())).toContain("GROQ_API_KEY");
  });
  it("transcribes cloud audio with automatic language detection then uses local word lookup", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    const network = vi
      .fn()
      .mockResolvedValue(Response.json({ text: "मुझे पानी चाहिए" }));
    vi.stubGlobal("fetch", network);
    const result = TranslationResultSchema.parse(
      await (
        await POST(
          request({
            audioBase64: "data:audio/webm;base64,QUJD",
            mimeType: "audio/webm",
          }),
        )
      ).json(),
    );
    expect(result.transcript).toBe("मुझे पानी चाहिए");
    expect(result.unsupportedText).toEqual(["मुझे", "पानी", "चाहिए"]);
    expect(result.gloss).toEqual([]);
    expect(network).toHaveBeenCalledTimes(1);
    const init = network.mock.calls[0]![1] as RequestInit;
    const form = init.body as FormData;
    expect(form.get("model")).toBe("whisper-large-v3-turbo");
    expect(form.has("language")).toBe(false);
    expect(await (form.get("file") as Blob).text()).toBe("ABC");
  });
  it("falls back to Gemini transcription when Groq fails", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    vi.stubEnv("GEMINI_API_KEY", "key");
    const network = vi
      .fn()
      .mockResolvedValueOnce(Response.json({}, { status: 503 }))
      .mockResolvedValueOnce(
        Response.json({
          candidates: [{ content: { parts: [{ text: "Hello" }] } }],
        }),
      );
    vi.stubGlobal("fetch", network);
    const result = TranslationResultSchema.parse(
      await (await POST(request({ audioBase64: "QUJD" }))).json(),
    );
    expect(result.transcript).toBe("Hello");
    expect(result.gloss).toEqual([]);
    expect(network).toHaveBeenCalledTimes(2);
    expect(network.mock.calls[1]![0]).toContain("gemini-2.5-flash");
  });
  it("returns 502 when audio transcription fails", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    expect((await POST(request({ audioBase64: "QUJD" }))).status).toBe(502);
  });
  it("cancels provider work without starting a fallback after client abort", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    vi.stubEnv("GEMINI_API_KEY", "key");
    const controller = new AbortController();
    let providerSignal: AbortSignal | undefined;
    const network = vi.fn((_url: unknown, init: RequestInit) => {
      providerSignal = init.signal!;
      return new Promise<Response>((_resolve, reject) => {
        providerSignal!.addEventListener(
          "abort",
          () => reject(new DOMException("Aborted", "AbortError")),
          { once: true },
        );
      });
    });
    vi.stubGlobal("fetch", network);
    const response = POST(request({ audioBase64: "QUJD" }, controller.signal));
    await vi.waitFor(() => expect(network).toHaveBeenCalledTimes(1));
    controller.abort();
    expect(providerSignal?.aborted).toBe(true);
    expect((await response).status).toBe(499);
    expect(network).toHaveBeenCalledTimes(1);
  });
});
