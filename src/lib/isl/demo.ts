// Exact demo interpretations. Ordinary input continues through word lookup.
import type { Cue } from "./catalog";

export interface DemoSegment {
  text: string;
  signs: string[];
  cue?: Cue;
  spelling?: string;
}
export interface ReceptionDemo {
  id: string;
  label: string;
  aliases?: string[];
  segments: DemoSegment[];
}
export const receptionDemo: ReceptionDemo[] = [
  {
    id: "greeting",
    label: "Hello! Good morning. What is your name?",
    aliases: [
      "नमस्ते सुप्रभात आपका नाम क्या है",
      "Hello good morning aapka naam kya hai",
    ],
    segments: [
      { text: "Hello", signs: ["GREET"], cue: "greet" },
      { text: "Good morning", signs: ["GOOD", "MORNING"], cue: "greet" },
      { text: "What is your name?", signs: ["YOU", "NAME", "WHAT"], cue: "wh" },
    ],
  },
  {
    id: "symptoms",
    label: "क्या आपको बुखार या दर्द है?",
    aliases: [
      "क्या आपको बुख़ार या दर्द है",
      "Kya aapko bukhar ya dard hai",
      "Do you have fever or pain?",
    ],
    segments: [
      { text: "आपको", signs: ["YOU"], cue: "polar" },
      { text: "बुखार", signs: ["FEVER"], cue: "polar" },
      {
        text: "या",
        signs: ["LETTER-O", "LETTER-R"],
        spelling: "OR",
        cue: "polar",
      },
      { text: "दर्द", signs: ["PAIN"], cue: "polar" },
    ],
  },
  {
    id: "fever-onset",
    label: "Aapko kab se fever ho raha hai?",
    aliases: [
      "आपको कब से बुखार हो रहा है",
      "आपको कब से फीवर हो रहा है",
      "Since when have you had a fever?",
    ],
    segments: [
      { text: "Aapko", signs: ["YOU"], cue: "wh" },
      { text: "fever", signs: ["FEVER"], cue: "wh" },
      { text: "kab se", signs: ["SINCE", "WHEN"], cue: "wh" },
    ],
  },
  {
    id: "room-three",
    label: "Okay. Please visit Room Number 3.",
    aliases: [
      "Okay please visit room number three",
      "ठीक है कृपया कमरा नंबर 3 में जाइए",
    ],
    segments: [
      { text: "Okay", signs: ["OKAY"] },
      { text: "Please", signs: ["PLEASE"] },
      { text: "Room Number 3", signs: ["ROOM", "NUMBER", "THREE"] },
      { text: "visit", signs: ["GO"] },
    ],
  },
  {
    id: "pharmacy",
    label: "Doctor se milne ke baad pharmacy se medicine le lijiye.",
    aliases: [
      "Doctor se milane ke baad pharmacy se medicine le lijiye",
      "Doctor se milne ke bad pharmacy se medicine le lijiye",
      "Doctor se milane ke bad pharmacy se medicine le lijiye",
      "डॉक्टर से मिलने के बाद फार्मेसी से मेडिसिन ले लीजिए",
      "डॉक्टर से मिलने के बाद दवा की दुकान से दवा ले लीजिए",
      "After meeting the doctor take medicine from the pharmacy",
    ],
    segments: [
      { text: "Doctor se milne", signs: ["DOCTOR", "MEET"] },
      { text: "ke baad", signs: ["AFTER"] },
      { text: "pharmacy se", signs: ["MEDICINE", "SHOP"] },
      { text: "medicine le lijiye", signs: ["MEDICINE", "TAKE"] },
    ],
  },
  {
    id: "fasting",
    label: "कृपया कल सुबह खाली पेट आइए।",
    aliases: [
      "Kripya kal subah khali pet aaiye",
      "Kripya cal subah khali pet I hai",
      "Kripya kal subah khali pet I hai",
      "Kripya cal subah khali pet aaiye",
      "Please come tomorrow morning on an empty stomach",
    ],
    segments: [
      { text: "कृपया", signs: ["PLEASE"] },
      { text: "कल सुबह", signs: ["TOMORROW", "MORNING"] },
      { text: "खाली पेट", signs: ["EMPTY", "STOMACH"] },
      { text: "आइए", signs: ["COME"] },
    ],
  },
  {
    id: "how-are-you",
    label: "Hello, how are you?",
    aliases: [
      "नमस्ते, आप कैसे हैं?",
      "नमस्कार आप कैसे हैं",
      "Hello, aap kaise hain?",
      "Namaste aap kaise ho",
    ],
    segments: [
      { text: "Hello", signs: ["GREET"], cue: "greet" },
      { text: "How are you?", signs: ["YOU", "HOW"], cue: "wh" },
    ],
  },
];

// These aliases expose the new signs to the regular word-by-word path too.
export const demoVocabulary: Record<string, string[]> = {
  HOW: ["how", "kaise", "kaisi", "kaisa", "कैसे", "कैसी", "कैसा"],
  GOOD: ["good", "achha", "अच्छा"],
  MORNING: ["morning", "subah", "सुबह"],
  FEVER: ["fever", "bukhar", "bukhaar", "बुखार", "बुख़ार"],
  PAIN: ["pain", "dard", "दर्द"],
  SINCE: ["since"],
  WHEN: ["when", "kab", "कब"],
  OKAY: ["okay", "ok", "theek", "ठीक"],
  PLEASE: ["please", "kripya", "कृपया"],
  GO: ["go", "visit", "jao", "जाइए"],
  ROOM: ["room", "kamra", "कमरा"],
  NUMBER: ["number", "नंबर", "नम्बर"],
  THREE: ["3", "३", "three", "teen", "तीन"],
  DOCTOR: ["doctor", "डॉक्टर"],
  MEET: ["meet", "milne", "मिलने"],
  AFTER: ["after", "baad", "बाद"],
  MEDICINE: ["medicine", "medicines", "dawa", "dawai", "दवा", "दवाई"],
  SHOP: ["shop", "dukan", "dukaan", "दुकान"],
  TAKE: ["take", "lijiye", "लीजिए", "लिजिए"],
  TOMORROW: ["tomorrow"],
  EMPTY: ["empty", "khali", "khaali", "खाली"],
  STOMACH: ["stomach", "pet", "पेट"],
  COME: ["come", "aaiye", "aaiyey", "आइए", "आईए"],
};

const demoKey = (text: string) =>
  text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
const demoByInput = new Map(
  receptionDemo.flatMap((demo) =>
    [demo.label, ...(demo.aliases ?? [])].map(
      (text) => [demoKey(text), demo] as const,
    ),
  ),
);
export const findReceptionDemo = (text: string) =>
  demoByInput.get(demoKey(text));
