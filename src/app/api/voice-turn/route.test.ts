import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "./route";
import { TranslationResultSchema } from "@/lib/translation/schema";

function request(body: unknown) {
  return new Request("http://localhost/api/voice-turn", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
const groqResult = (words = ["HELLO", "FS:RAMESH"]) =>
  Response.json({
    choices: [
      {
        message: {
          content: JSON.stringify({ glossWords: words, unsupportedText: [] }),
        },
      },
    ],
  });

describe("voice to ASL API", () => {
  beforeEach(() => {
    vi.stubEnv("GROQ_API_KEY", "");
    vi.stubEnv("GEMINI_API_KEY", "");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reports cloud availability without exposing keys", async () => {
    expect(await GET().json()).toEqual({ cloudAudioAvailable: false });
    vi.stubEnv("GROQ_API_KEY", "secret");
    expect(await GET().json()).toEqual({ cloudAudioAvailable: true });
  });

  it("returns generic local output and preserves unsupported scripts", async () => {
    const res = await POST(request({ transcript: "Hello こんにちは" }));
    expect(res.status).toBe(200);
    const result = TranslationResultSchema.parse(await res.json());
    expect(result.transcript).toBe("Hello こんにちは");
    expect(result.unsupportedText).toEqual(["こんにちは"]);
    expect(result.source).toBe("local-fallback");
    expect(result).not.toHaveProperty("formUpdates");
  });

  it("rejects missing, blank, oversized, and malformed input", async () => {
    for (const input of [
      {},
      { transcript: "  " },
      { transcript: "a".repeat(6001) },
      { transcript: 12 },
    ]) {
      expect((await POST(request(input))).status).toBe(400);
    }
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

  it("asks Groq for ASL glosses without hospital extraction and preserves source transcript", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    const fetchMock = vi.fn().mockResolvedValue(groqResult());
    vi.stubGlobal("fetch", fetchMock);
    const res = await POST(request({ transcript: "नमस्ते Ramesh" }));
    const result = TranslationResultSchema.parse(await res.json());
    expect(result.transcript).toBe("नमस्ते Ramesh");
    expect(result.gloss.map((t) => t.gloss)).toEqual(["HELLO", "FS:RAMESH"]);
    expect(result.source).toBe("groq");
    const init = fetchMock.mock.calls[0]![1] as RequestInit;
    expect(init.body).toContain("ASL");
    expect(init.body).not.toContain("OPD");
    expect(init.body).not.toContain("formUpdates");
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it("transcribes cloud audio with automatic language detection before translating", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(Response.json({ text: "नमस्ते" }))
      .mockResolvedValueOnce(groqResult(["HELLO"]));
    vi.stubGlobal("fetch", fetchMock);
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
    expect(result.transcript).toBe("नमस्ते");
    const init = fetchMock.mock.calls[0]![1] as RequestInit;
    const form = init.body as FormData;
    expect(form.get("model")).toBe("whisper-large-v3-turbo");
    expect(form.has("language")).toBe(false);
    expect(await (form.get("file") as Blob).text()).toBe("ABC");
  });

  it("uses Gemini audio and translation when Groq is unavailable", async () => {
    vi.stubEnv("GEMINI_API_KEY", "key");
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        Response.json({
          candidates: [{ content: { parts: [{ text: "hello" }] } }],
        }),
      )
      .mockResolvedValueOnce(
        Response.json({
          candidates: [
            {
              content: {
                parts: [{ text: '```json\n{"glossWords":["HELLO"]}\n```' }],
              },
            },
          ],
        }),
      );
    vi.stubGlobal("fetch", fetchMock);
    const result = TranslationResultSchema.parse(
      await (await POST(request({ audioBase64: "QUJD" }))).json(),
    );
    expect(result.source).toBe("gemini");
    expect(result.gloss[0]?.gloss).toBe("HELLO");
    expect(fetchMock.mock.calls[0]![0]).toContain("gemini-2.5-flash");
  });

  it("falls through Groq to Gemini and then local rules when providers fail", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    vi.stubEnv("GEMINI_API_KEY", "key");
    const fetchMock = vi
      .fn()
      .mockResolvedValue(Response.json({ error: "down" }, { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);
    const result = TranslationResultSchema.parse(
      await (await POST(request({ transcript: "hello" }))).json(),
    );
    expect(result.source).toBe("local-fallback");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("returns 502 on transcription failure rather than inventing a transcript", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    expect((await POST(request({ audioBase64: "QUJD" }))).status).toBe(502);
  });

  it("preserves unsupported provider glosses for diagnostics", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(groqResult(["HELLO", "नमस्ते"])),
    );
    const result = TranslationResultSchema.parse(
      await (await POST(request({ transcript: "hello नमस्ते" }))).json(),
    );
    expect(result.unsupportedText).toEqual(["नमस्ते"]);
    expect(result.gloss).toHaveLength(1);
  });
  it("cancels upstream provider work and avoids fallback after a client abort", async () => {
    vi.stubEnv("GROQ_API_KEY", "key");
    vi.stubEnv("GEMINI_API_KEY", "key");
    const controller = new AbortController();
    let providerSignal: AbortSignal | undefined;
    const fetchMock = vi.fn((_url: unknown, init: RequestInit) => {
      providerSignal = init.signal!;
      return new Promise<Response>((_resolve, reject) => {
        providerSignal!.addEventListener(
          "abort",
          () => reject(new DOMException("Aborted", "AbortError")),
          { once: true },
        );
      });
    });
    vi.stubGlobal("fetch", fetchMock);
    const req = new Request("http://localhost/api/voice-turn", {
      method: "POST",
      body: JSON.stringify({ transcript: "hello" }),
      signal: controller.signal,
    });
    const responsePromise = POST(req);
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    controller.abort();
    expect(providerSignal?.aborted).toBe(true);
    expect((await responsePromise).status).toBe(499);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("returns playable ASL for a browser-recognized Hindi transcript without cloud keys", async () => {
    const response = await POST(request({ transcript: "नमस्ते मेरा नाम रमेश है" }));
    expect(response.status).toBe(200);
    const result = TranslationResultSchema.parse(await response.json());
    expect(result.source).toBe("local-fallback");
    expect(result.gloss.map((token) => token.gloss)).toEqual([
      "HELLO",
      "MY",
      "NAME",
      "FS:RAMESH",
    ]);
    expect(result.unsupportedText).toEqual([]);
  });
});
