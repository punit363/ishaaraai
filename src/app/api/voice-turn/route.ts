import { translateISL } from "@/lib/isl/translate";
import { TranslationInputSchema } from "@/lib/translation/schema";
import { InvalidGlossPlan, planWithOpenAI } from "@/lib/translation/openai";

const GROQ_STT_URL = "https://api.groq.com/openai/v1/audio/transcriptions";
const GEMINI_FLASH_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
function nonEmpty(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : undefined;
}

function stripBase64DataPrefix(raw: string): string {
  return raw.replace(/^data:[^,]+;base64,/i, "").trim();
}

function getFileExtension(mimeType: string): string {
  if (mimeType.includes("wav")) return "wav";
  if (mimeType.includes("mp4") || mimeType.includes("m4a")) return "m4a";
  if (mimeType.includes("ogg")) return "ogg";
  if (mimeType.includes("mpeg") || mimeType.includes("mp3")) return "mp3";
  return "webm";
}

async function transcribeWithGroq(
  audioBase64: string,
  mimeType: string,
  apiKey: string,
  clientSignal: AbortSignal,
): Promise<string> {
  const bytes = Buffer.from(stripBase64DataPrefix(audioBase64), "base64");
  const blob = new Blob([bytes], { type: mimeType });
  const form = new FormData();
  form.append("file", blob, `audio.${getFileExtension(mimeType)}`);
  form.append("model", "whisper-large-v3-turbo");

  const res = await fetch(GROQ_STT_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body: form,
    signal: AbortSignal.any([clientSignal, AbortSignal.timeout(10_000)]),
  });
  if (!res.ok) {
    throw new Error(`Groq STT failed with status ${res.status}`);
  }
  const data = (await res.json()) as { text?: unknown };
  if (typeof data.text !== "string" || !data.text.trim()) {
    throw new Error("Groq STT returned an empty transcript");
  }
  return data.text.trim();
}

async function transcribeWithGemini(
  audioBase64: string,
  mimeType: string,
  apiKey: string,
  clientSignal: AbortSignal,
): Promise<string> {
  const url = `${GEMINI_FLASH_URL}?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.any([clientSignal, AbortSignal.timeout(10_000)]),
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: "Detect the spoken language automatically and transcribe this audio verbatim in its original language, including mixed-language speech. Output only the transcript.",
            },
            {
              inlineData: {
                mimeType,
                data: stripBase64DataPrefix(audioBase64),
              },
            },
          ],
        },
      ],
    }),
  });
  if (!res.ok) {
    throw new Error(`Gemini STT failed with status ${res.status}`);
  }
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: unknown }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof text !== "string" || !text.trim()) {
    throw new Error("Gemini STT returned an empty transcript");
  }
  return text.trim();
}

export function GET(): Response {
  return Response.json({
    glossPlanningAvailable: Boolean(nonEmpty(process.env.OPENAI_API_KEY)),
    cloudAudioAvailable: Boolean(
      nonEmpty(process.env.GROQ_API_KEY) ??
      nonEmpty(process.env.GEMINI_API_KEY),
    ),
  });
}

export async function POST(req: Request): Promise<Response> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  if (req.signal.aborted) return new Response(null, { status: 499 });
  const input = TranslationInputSchema.safeParse(raw);
  if (!input.success)
    return Response.json(
      { error: "Invalid translation input." },
      { status: 400 },
    );
  let transcript = nonEmpty(input.data.transcript) ?? "";
  const audio = nonEmpty(input.data.audioBase64);
  const mime = nonEmpty(input.data.mimeType) ?? "audio/webm";
  const groqKey = nonEmpty(process.env.GROQ_API_KEY);
  const geminiKey = nonEmpty(process.env.GEMINI_API_KEY);
  if (!transcript && !audio)
    return Response.json(
      { error: "Provide a transcript or audio recording." },
      { status: 400 },
    );
  if (!transcript && audio) {
    if (!groqKey && !geminiKey)
      return Response.json(
        {
          error:
            "Audio transcription requires GROQ_API_KEY or GEMINI_API_KEY. Use browser speech or text input.",
        },
        { status: 400 },
      );
    if (groqKey) {
      try {
        transcript = await transcribeWithGroq(audio, mime, groqKey, req.signal);
      } catch {
        if (req.signal.aborted) return new Response(null, { status: 499 });
        /* Try the next provider. */
      }
    }
    if (!transcript && geminiKey) {
      try {
        transcript = await transcribeWithGemini(
          audio,
          mime,
          geminiKey,
          req.signal,
        );
      } catch {
        if (req.signal.aborted) return new Response(null, { status: 499 });
        /* Return an actionable error below. */
      }
    }
    if (!transcript)
      return Response.json(
        {
          error:
            "Audio transcription failed. Retry or use browser speech/text.",
        },
        { status: 502 },
      );
  }
  if (transcript.length > 6000)
    return Response.json(
      { error: "Transcript exceeds 6000 characters." },
      { status: 400 },
    );
  if (req.signal.aborted) return new Response(null, { status: 499 });
  const openaiKey = nonEmpty(process.env.OPENAI_API_KEY);
  if (openaiKey) {
    try {
      const result = await planWithOpenAI(
        transcript,
        openaiKey,
        req.signal,
        nonEmpty(process.env.OPENAI_GLOSS_MODEL),
      );
      if (req.signal.aborted) return new Response(null, { status: 499 });
      return Response.json(result);
    } catch (error) {
      if (req.signal.aborted) return new Response(null, { status: 499 });
      return Response.json({
        ...translateISL(transcript),
        plannerFallback:
          error instanceof InvalidGlossPlan ? "invalid-output" : "unavailable",
      });
    }
  }
  return Response.json(translateISL(transcript));
}
