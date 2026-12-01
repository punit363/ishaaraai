// Stable ISL gloss IDs and multilingual aliases for the conversation library.
// References identify the selected variant. Original motion data lives in conversation-motions.ts.
import { healthcareSigns } from "./healthcare";

export interface ConversationSign {
  caption: string;
  category: string;
  aliases: string[];
  reference: string;
  publisher: string;
  variant: string;
}
export const conversationSigns: Record<string, ConversationSign> = {
  ...healthcareSigns,
  COMPANY: {
    caption: "Company",
    category: "Places",
    aliases: [
      "company",
      "companies",
      "compani",
      "kampani",
      "kampni",
      "कंपनी",
      "कम्पनी",
    ],
    reference: "https://www.youtube.com/watch?v=eI4NQgjp5l0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Company”, selected performance. Regional origin unspecified.",
  },
  WHO: {
    caption: "Who",
    category: "Questions",
    aliases: ["who", "whom", "kaun", "koun", "कौन", "किसने"],
    reference: "https://www.youtube.com/watch?v=O8jMsqDMiRE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Who, whom”, selected performance. Regional origin unspecified.",
  },
  WHERE: {
    caption: "Where",
    category: "Questions",
    aliases: ["where", "kahan", "kahaan", "kidhar", "कहाँ", "कहां", "किधर"],
    reference: "https://www.youtube.com/watch?v=8wgrPnyzpMw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Where”, selected performance. Regional origin unspecified.",
  },
  WHY: {
    caption: "Why",
    category: "Questions",
    aliases: ["why", "kyun", "kyon", "क्यों"],
    reference: "https://www.youtube.com/watch?v=m4fQZijBvjo",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Why (sign 1)”, selected performance. Regional origin unspecified.",
  },
  WHICH: {
    caption: "Which",
    category: "Questions",
    aliases: [
      "which",
      "kaunsa",
      "kaunsi",
      "konsi",
      "konsa",
      "konse",
      "kaunse",
      "कौन सा",
      "कौन सी",
    ],
    reference: "https://www.youtube.com/watch?v=H0G_jCcuCWU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Which”, selected performance. Regional origin unspecified.",
  },
  "HOW-MANY": {
    caption: "How many",
    category: "Questions",
    aliases: ["how many", "kitne", "कितने", "कितनी"],
    reference: "https://www.youtube.com/watch?v=kjbYH9I5O4U",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “How many”, selected performance. Regional origin unspecified.",
  },
  "HOW-MUCH": {
    caption: "How much",
    category: "Questions",
    aliases: ["how much", "kitna", "कितना"],
    reference: "https://www.youtube.com/watch?v=3fh4S64bvM4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “How much meaning”, selected performance. Regional origin unspecified.",
  },
  WE: {
    caption: "We",
    category: "People",
    aliases: ["we", "us", "our", "hum", "ham", "hamara", "हम", "हमारा", "हमारे"],
    reference: "https://www.youtube.com/watch?v=hNkBC1bIFz8",
    publisher: "ISLRTC",
    variant: "ISLRTC “We”, selected performance. Regional origin unspecified.",
  },
  THEY: {
    caption: "They",
    category: "People",
    aliases: ["they", "them", "their", "ve", "वे", "उनका"],
    reference: "https://www.youtube.com/watch?v=7qLPwuH3tVw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “They”, selected performance. Regional origin unspecified.",
  },
  HERE: {
    caption: "Here",
    category: "Location",
    aliases: ["here", "yahan", "yahaan", "यहाँ", "यहां"],
    reference: "https://www.youtube.com/watch?v=qpUbTS4pCWU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Here”, selected performance. Regional origin unspecified.",
  },
  THERE: {
    caption: "There",
    category: "Location",
    aliases: ["there", "wahan", "vahaan", "वहाँ", "वहां"],
    reference: "https://www.youtube.com/watch?v=ZIKWlQUff9c",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “There”, selected performance. Regional origin unspecified.",
  },
  THIS: {
    caption: "This",
    category: "Location",
    aliases: ["this", "yeh", "yah", "यह"],
    reference: "https://www.youtube.com/watch?v=hnIlCRz665c",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “This”, selected performance. Regional origin unspecified.",
  },
  THAT: {
    caption: "That",
    category: "Location",
    aliases: ["that", "वह चीज"],
    reference: "https://www.youtube.com/watch?v=AEfFAtmkt6o",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “That”, selected performance. Regional origin unspecified.",
  },
  HAVE: {
    caption: "Have",
    category: "Actions",
    aliases: ["have", "has", "having", "पास", "paas"],
    reference: "https://www.youtube.com/watch?v=hDsmZPfUGzc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Have”, selected performance. Regional origin unspecified.",
  },
  CAN: {
    caption: "Able / can",
    category: "Actions",
    aliases: ["can", "able", "sakta", "sakti", "sakte", "सकता", "सकती", "सकते"],
    reference: "https://www.youtube.com/watch?v=_a81r3Cftzk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Able, can”, selected performance. Regional origin unspecified.",
  },
  KNOW: {
    caption: "Know",
    category: "Actions",
    aliases: ["know", "knows", "jaanta", "jaanti", "जानता", "जानती", "जानते"],
    reference: "https://www.youtube.com/watch?v=GTsvj01_GEk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Know”, selected performance. Regional origin unspecified.",
  },
  UNDERSTAND: {
    caption: "Understand",
    category: "Actions",
    aliases: [
      "understand",
      "understands",
      "samajh",
      "samajhna",
      "समझ",
      "समझना",
      "समझते",
    ],
    reference: "https://www.youtube.com/watch?v=dPSB-HxRET4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Understand, comprehend, grasp (sign 1)”, selected performance. Regional origin unspecified.",
  },
  REMEMBER: {
    caption: "Remember",
    category: "Actions",
    aliases: ["remember", "yaad", "याद"],
    reference: "https://www.youtube.com/watch?v=Q25uAMfX5Fc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Remember”, selected performance. Regional origin unspecified.",
  },
  FORGET: {
    caption: "Forget",
    category: "Actions",
    aliases: ["forget", "forgot", "bhool", "भूल", "भूलना"],
    reference: "https://www.youtube.com/watch?v=DpoUiyIlk2k",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Forget”, selected performance. Regional origin unspecified.",
  },
  LIKE: {
    caption: "Like",
    category: "Feelings",
    aliases: ["like", "likes", "pasand", "पसंद", "पसन्द"],
    reference: "https://www.youtube.com/watch?v=T9eBnmIRtqg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Like”, selected performance. Regional origin unspecified.",
  },
  LOVE: {
    caption: "Love",
    category: "Feelings",
    aliases: ["love", "loves", "pyaar", "pyar", "प्यार", "प्रेम"],
    reference: "https://www.youtube.com/watch?v=BppcZzS6-Jg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Love”, selected performance. Regional origin unspecified.",
  },
  NEED: {
    caption: "Need",
    category: "Actions",
    aliases: ["need", "needs", "zaroorat", "zarurat", "जरूरत", "ज़रूरत"],
    reference: "https://www.youtube.com/watch?v=Z1rwaj311WE",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Need-1”, selected performance. Regional origin unspecified.",
  },
  GIVE: {
    caption: "Give",
    category: "Actions",
    aliases: ["give", "gives", "dijiye", "दीजिए", "देना", "दे"],
    reference: "https://www.youtube.com/watch?v=t5PpODp9ey0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Give”, selected performance. Regional origin unspecified.",
  },
  GET: {
    caption: "Receive",
    category: "Actions",
    aliases: ["get", "receive", "received", "paana", "पाना", "प्राप्त"],
    reference: "https://www.youtube.com/watch?v=Xu7Bjpz-ZRs",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Receive”, selected performance. Regional origin unspecified.",
  },
  ASK: {
    caption: "Ask",
    category: "Communication",
    aliases: ["ask", "asks", "pooch", "poochna", "puchna", "पूछ", "पूछना"],
    reference: "https://www.youtube.com/watch?v=Owp1cwVnCok",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Ask, question”, selected performance. Regional origin unspecified.",
  },
  TELL: {
    caption: "Tell",
    category: "Communication",
    aliases: [
      "tell",
      "tells",
      "batao",
      "bataye",
      "bataiye",
      "बताओ",
      "बताइए",
      "बताना",
    ],
    reference: "https://www.youtube.com/watch?v=whmbYHrlP-A",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Tell”, selected performance. Regional origin unspecified.",
  },
  SPEAK: {
    caption: "Speak",
    category: "Communication",
    aliases: [
      "speak",
      "speech",
      "talk",
      "say",
      "bol",
      "bolo",
      "boliye",
      "बोल",
      "बोलो",
      "बोलिए",
      "बात",
    ],
    reference: "https://www.youtube.com/watch?v=gNuAOCWJkZc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Speak, speech (sign 1)”, selected performance. Regional origin unspecified.",
  },
  LISTEN: {
    caption: "Listen",
    category: "Communication",
    aliases: ["listen", "hear", "suno", "suniye", "सुनो", "सुनिए", "सुनना"],
    reference: "https://www.youtube.com/watch?v=0uvuluJqqAM",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Hear, listen (sign 1)”, selected performance. Regional origin unspecified.",
  },
  SEE: {
    caption: "See",
    category: "Communication",
    aliases: ["see", "sees", "देखना", "देखता", "dekhta"],
    reference: "https://www.youtube.com/watch?v=7ZzerQxIzp4",
    publisher: "ISLRTC",
    variant: "ISLRTC “See”, selected performance. Regional origin unspecified.",
  },
  LOOK: {
    caption: "Look",
    category: "Communication",
    aliases: ["look", "gaze", "dekho", "dekhiye", "देखो", "देखिए"],
    reference: "https://www.youtube.com/watch?v=WlhFpHM7lYY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Look, gaze, see”, selected performance. Regional origin unspecified.",
  },
  READ: {
    caption: "Read",
    category: "Actions",
    aliases: ["read", "reads", "padh", "padhna", "पढ़", "पढ़ना", "पढ़ता"],
    reference: "https://www.youtube.com/watch?v=wB_IFLoc1yE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Read”, selected performance. Regional origin unspecified.",
  },
  WRITE: {
    caption: "Write",
    category: "Actions",
    aliases: ["write", "writes", "likh", "likhna", "लिख", "लिखना", "लिखिए"],
    reference: "https://www.youtube.com/watch?v=UFePdoNR_KM",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Write”, selected performance. Regional origin unspecified.",
  },
  LEARN: {
    caption: "Learn",
    category: "Education",
    aliases: ["learn", "learning", "seekh", "seekhna", "सीख", "सीखना"],
    reference: "https://www.youtube.com/watch?v=MAZVS8doD6E",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Learn (sign 1)”, selected performance. Regional origin unspecified.",
  },
  TEACH: {
    caption: "Teach",
    category: "Education",
    aliases: ["teach", "teaching", "sikhao", "sikhana", "सिखाओ", "सिखाना"],
    reference: "https://www.youtube.com/watch?v=ClqG0IIVDBA",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Teach”, selected performance. Regional origin unspecified.",
  },
  WORK: {
    caption: "Work",
    category: "Actions",
    aliases: ["work", "working", "job", "kaam", "काम", "नौकरी", "naukri"],
    reference: "https://www.youtube.com/watch?v=huwLYnZ6dMA",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Work sign 1”, selected performance. Regional origin unspecified.",
  },
  PLAY: {
    caption: "Play",
    category: "Actions",
    aliases: ["play", "playing", "khel", "khelna", "खेल", "खेलना"],
    reference: "https://www.youtube.com/watch?v=gldUPLf591Y",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Play”, selected performance. Regional origin unspecified.",
  },
  LIVE: {
    caption: "Live",
    category: "Actions",
    aliases: [
      "live",
      "lives",
      "living",
      "rehna",
      "rehta",
      "रहना",
      "रहता",
      "रहती",
    ],
    reference: "https://www.youtube.com/watch?v=rVt3yJrZDaM",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Live”, selected performance. Regional origin unspecified.",
  },
  SLEEP: {
    caption: "Sleep",
    category: "Actions",
    aliases: ["sleep", "sleeping", "sona", "so", "सोना", "सो", "नींद", "neend"],
    reference: "https://www.youtube.com/watch?v=nIBj-sIAi3s",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sleep”, selected performance. Regional origin unspecified.",
  },
  WAKE: {
    caption: "Wake up",
    category: "Actions",
    aliases: ["wake up", "get up", "wake", "utho", "उठो", "जागना", "jaagna"],
    reference: "https://www.youtube.com/watch?v=2GS4eJRYIi8",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Get up, wake up”, selected performance. Regional origin unspecified.",
  },
  SIT: {
    caption: "Sit",
    category: "Actions",
    aliases: [
      "sit",
      "seated",
      "baith",
      "baitho",
      "baithiye",
      "बैठ",
      "बैठो",
      "बैठिए",
    ],
    reference: "https://www.youtube.com/watch?v=CEHCaHC8hK0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sit (sign 1)”, selected performance. Regional origin unspecified.",
  },
  STAND: {
    caption: "Stand",
    category: "Actions",
    aliases: ["stand", "standing", "khade", "खड़े", "खड़ा", "खड़ा"],
    reference: "https://www.youtube.com/watch?v=7vcIlpGP_D0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Stand”, selected performance. Regional origin unspecified.",
  },
  WALK: {
    caption: "Walk",
    category: "Actions",
    aliases: ["walk", "walking", "chalna", "chalo", "चलना", "चलो"],
    reference: "https://www.youtube.com/watch?v=Q1FtAjA_raE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Walk”, selected performance. Regional origin unspecified.",
  },
  RUN: {
    caption: "Run",
    category: "Actions",
    aliases: ["run", "running", "daud", "daudo", "दौड़", "दौड़ो"],
    reference: "https://www.youtube.com/watch?v=UWzrvtCcWDA",
    publisher: "ISLRTC",
    variant: "ISLRTC “Run”, selected performance. Regional origin unspecified.",
  },
  WAIT: {
    caption: "Wait",
    category: "Actions",
    aliases: ["wait", "waiting", "रुकिए", "rukiye", "इंतजार", "intezaar"],
    reference: "https://www.youtube.com/watch?v=I3haAOluERo",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Wait”, selected performance. Regional origin unspecified.",
  },
  HELP: {
    caption: "Help",
    category: "Actions",
    aliases: ["help", "madad", "मदद", "सहायता", "sahayata"],
    reference: "https://www.youtube.com/watch?v=0iE1wBnQ7JY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Help”, selected performance. Regional origin unspecified.",
  },
  START: {
    caption: "Start",
    category: "Actions",
    aliases: ["start", "begin", "shuru", "शुरू", "शुरुआत"],
    reference: "https://www.youtube.com/watch?v=f0EqkYZvyIQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Start, begin (sign 1)”, selected performance. Regional origin unspecified.",
  },
  FINISH: {
    caption: "Finish",
    category: "Actions",
    aliases: [
      "finish",
      "finished",
      "complete",
      "done",
      "khatam",
      "खत्म",
      "समाप्त",
    ],
    reference: "https://www.youtube.com/watch?v=kYwtY_FCM1c",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Complete, finish”, selected performance. Regional origin unspecified.",
  },
  AGAIN: {
    caption: "Again",
    category: "Quantity",
    aliases: ["again", "repeat", "dobara", "phir", "दोबारा", "फिर", "दुबारा"],
    reference: "https://www.youtube.com/watch?v=aO1B2sAfigI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Again, repeat (sign 1)”, selected performance. Regional origin unspecified.",
  },
  MORE: {
    caption: "More",
    category: "Quantity",
    aliases: ["more", "zyada", "jyada", "ज़्यादा", "ज्यादा", "अधिक", "adhik"],
    reference: "https://www.youtube.com/watch?v=xiG01KYGOiw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “More (sign 1)”, selected performance. Regional origin unspecified.",
  },
  LESS: {
    caption: "Less",
    category: "Quantity",
    aliases: ["less", "few", "kam", "कम"],
    reference: "https://www.youtube.com/watch?v=F9JOa0fXPI4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Less, few”, selected performance. Regional origin unspecified.",
  },
  ALL: {
    caption: "All",
    category: "Quantity",
    aliases: ["all", "everyone", "sab", "sabhi", "सब", "सभी"],
    reference: "https://www.youtube.com/watch?v=NNAmDtu46B0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “All (sign 1)”, selected performance. Regional origin unspecified.",
  },
  SOME: {
    caption: "Some",
    category: "Quantity",
    aliases: ["some", "kuch", "कुछ"],
    reference: "https://www.youtube.com/watch?v=DdLcNUoMf1c",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Some”, selected performance. Regional origin unspecified.",
  },
  SAME: {
    caption: "Same",
    category: "Descriptions",
    aliases: ["same", "samaan", "समान", "एक जैसा"],
    reference: "https://www.youtube.com/watch?v=JJamPbb5o_A",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Same (sign 1)”, selected performance. Regional origin unspecified.",
  },
  DIFFERENT: {
    caption: "Different",
    category: "Descriptions",
    aliases: ["different", "alag", "अलग"],
    reference: "https://www.youtube.com/watch?v=cBtN1DlLXAs",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Different”, selected performance. Regional origin unspecified.",
  },
  CORRECT: {
    caption: "Correct",
    category: "Descriptions",
    aliases: ["correct", "sahi", "सही"],
    reference: "https://www.youtube.com/watch?v=fypgOaSbEjY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Correct, right”, selected performance. Regional origin unspecified.",
  },
  WRONG: {
    caption: "Wrong",
    category: "Descriptions",
    aliases: ["wrong", "incorrect", "galat", "गलत"],
    reference: "https://www.youtube.com/watch?v=n0NXSLz7Skk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Wrong, incorrect”, selected performance. Regional origin unspecified.",
  },
  BIG: {
    caption: "Big",
    category: "Descriptions",
    aliases: ["big", "large", "bada", "badi", "बड़ा", "बड़ी"],
    reference: "https://www.youtube.com/watch?v=BFYTOi2N1w8",
    publisher: "ISLRTC",
    variant: "ISLRTC “Big”, selected performance. Regional origin unspecified.",
  },
  SMALL: {
    caption: "Small",
    category: "Descriptions",
    aliases: ["small", "little", "chhota", "chota", "छोटा", "छोटी"],
    reference: "https://www.youtube.com/watch?v=k0pUR0HlaNw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Small”, selected performance. Regional origin unspecified.",
  },
  FAST: {
    caption: "Fast",
    category: "Descriptions",
    aliases: ["fast", "quick", "quickly", "jaldi", "tez", "जल्दी", "तेज़", "तेज"],
    reference: "https://www.youtube.com/watch?v=vR-4fr66eOE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Fast (sign 1)”, selected performance. Regional origin unspecified.",
  },
  SLOW: {
    caption: "Slow",
    category: "Descriptions",
    aliases: ["slow", "slowly", "dheere", "dhire", "धीरे"],
    reference: "https://www.youtube.com/watch?v=_sL5FydI-Is",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Slow”, selected performance. Regional origin unspecified.",
  },
  HOT: {
    caption: "Hot",
    category: "Descriptions",
    aliases: ["hot", "garam", "garm", "गरम", "गर्म"],
    reference: "https://www.youtube.com/watch?v=ke8JRiFHx3g",
    publisher: "ISLRTC",
    variant: "ISLRTC “Hot”, selected performance. Regional origin unspecified.",
  },
  COLD: {
    caption: "Cold",
    category: "Descriptions",
    aliases: ["cold", "thanda", "thandi", "ठंडा", "ठंडी", "ठंड", "thand"],
    reference: "https://www.youtube.com/watch?v=EdGBkBi0xQ4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Cold”, selected performance. Regional origin unspecified.",
  },
  CLEAN: {
    caption: "Clean",
    category: "Descriptions",
    aliases: ["clean", "tidy", "saaf", "saf", "साफ", "साफ़"],
    reference: "https://www.youtube.com/watch?v=WiOoeG7LL6I",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Clean, tidy”, selected performance. Regional origin unspecified.",
  },
  HAPPY: {
    caption: "Happy",
    category: "Feelings",
    aliases: ["happy", "khush", "खुश", "ख़ुश"],
    reference: "https://www.youtube.com/watch?v=p9SdpeHMkZ0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Happy”, selected performance. Regional origin unspecified.",
  },
  SAD: {
    caption: "Sad",
    category: "Feelings",
    aliases: ["sad", "udas", "udaas", "उदास"],
    reference: "https://www.youtube.com/watch?v=vzzmwuU-sMg",
    publisher: "ISLRTC",
    variant: "ISLRTC “Sad”, selected performance. Regional origin unspecified.",
  },
  ANGRY: {
    caption: "Angry",
    category: "Feelings",
    aliases: ["angry", "gussa", "गुस्सा", "नाराज़", "naraz"],
    reference: "https://www.youtube.com/watch?v=x5VIvDZhXNg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Angry”, selected performance. Regional origin unspecified.",
  },
  TIRED: {
    caption: "Tired",
    category: "Feelings",
    aliases: ["tired", "exhausted", "thaka", "thaki", "थका", "थकी", "थकान"],
    reference: "https://www.youtube.com/watch?v=r9DiSHym81k",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Tired, exhausted, fatigued”, selected performance. Regional origin unspecified.",
  },
  HUNGRY: {
    caption: "Hungry",
    category: "Feelings",
    aliases: ["hungry", "bhookh", "bhukh", "भूख", "भूखा", "bhookha"],
    reference: "https://www.youtube.com/watch?v=Hx_qIWAYD-g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Hungry sign 1”, selected performance. Regional origin unspecified.",
  },
  THIRSTY: {
    caption: "Thirsty",
    category: "Feelings",
    aliases: ["thirsty", "thirst", "pyaas", "pyas", "प्यास", "प्यासा"],
    reference: "https://www.youtube.com/watch?v=eELQUxt6rUE",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Thirsty”, selected performance. Regional origin unspecified.",
  },
  SICK: {
    caption: "Sick",
    category: "Feelings",
    aliases: ["sick", "ill", "unwell", "bimar", "beemar", "बीमार", "तबीयत"],
    reference: "https://www.youtube.com/watch?v=z_WykkCqulk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sick (sign 1)”, selected performance. Regional origin unspecified.",
  },
  SORRY: {
    caption: "Sorry",
    category: "Communication",
    aliases: ["sorry", "maaf", "माफ", "माफ़", "क्षमा", "kshama"],
    reference: "https://www.youtube.com/watch?v=TiPPYhh323E",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sorry (sign 1)”, selected performance. Regional origin unspecified.",
  },
  WELCOME: {
    caption: "Welcome",
    category: "Communication",
    aliases: ["welcome", "invite", "swagat", "स्वागत"],
    reference: "https://www.youtube.com/watch?v=P8c9TRiU7HI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Invite, welcome”, selected performance. Regional origin unspecified.",
  },
  FRIEND: {
    caption: "Friend",
    category: "People",
    aliases: ["friend", "friends", "dost", "दोस्त", "मित्र", "mitra"],
    reference: "https://www.youtube.com/watch?v=z2B7VrBSA5c",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Friend”, selected performance. Regional origin unspecified.",
  },
  FAMILY: {
    caption: "Family",
    category: "People",
    aliases: ["family", "parivar", "pariwar", "परिवार"],
    reference: "https://www.youtube.com/watch?v=koQGuKWogME",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Family (sign 1)”, selected performance. Regional origin unspecified.",
  },
  MOTHER: {
    caption: "Mother",
    category: "People",
    aliases: ["mother", "mom", "mum", "maa", "ma", "माँ", "मां", "माता"],
    reference: "https://www.youtube.com/watch?v=Kxj8mG2kNCc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Mother”, selected performance. Regional origin unspecified.",
  },
  FATHER: {
    caption: "Father",
    category: "People",
    aliases: ["father", "dad", "papa", "pita", "पिता", "पापा"],
    reference: "https://www.youtube.com/watch?v=Gm2HCSz7Jqg",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Father”, selected performance. Regional origin unspecified.",
  },
  BROTHER: {
    caption: "Brother",
    category: "People",
    aliases: ["brother", "bhai", "भाई"],
    reference: "https://www.youtube.com/watch?v=rOcFkQzLhLQ",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Brother”, selected performance. Regional origin unspecified.",
  },
  SISTER: {
    caption: "Sister",
    category: "People",
    aliases: ["sister", "behen", "bahan", "बहन"],
    reference: "https://www.youtube.com/watch?v=SxnoRhqRU6M",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sister”, selected performance. Regional origin unspecified.",
  },
  CHILD: {
    caption: "Child",
    category: "People",
    aliases: ["child", "children", "kid", "bachcha", "baccha", "बच्चा", "बच्चे"],
    reference: "https://www.youtube.com/watch?v=vLbvf0zEj5M",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Child”, selected performance. Regional origin unspecified.",
  },
  MAN: {
    caption: "Man",
    category: "People",
    aliases: ["man", "male", "aadmi", "admi", "आदमी", "पुरुष"],
    reference: "https://www.youtube.com/watch?v=KTnQ_qP1iP4",
    publisher: "ISLRTC",
    variant: "ISLRTC “Man”, selected performance. Regional origin unspecified.",
  },
  WOMAN: {
    caption: "Woman",
    category: "People",
    aliases: ["woman", "female", "aurat", "mahila", "औरत", "महिला"],
    reference: "https://www.youtube.com/watch?v=zJmlqjm_b5g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Woman, female”, selected performance. Regional origin unspecified.",
  },
  PERSON: {
    caption: "Person",
    category: "People",
    aliases: ["person", "people", "vyakti", "लोग", "व्यक्ति", "log"],
    reference: "https://www.youtube.com/watch?v=5blOEOqlkZ0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Person”, selected performance. Regional origin unspecified.",
  },
  TEACHER: {
    caption: "Teacher",
    category: "Education",
    aliases: ["teacher", "teachers", "adhyapak", "शिक्षक", "अध्यापक", "shikshak"],
    reference: "https://www.youtube.com/watch?v=HhgJ2Je_cSs",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Teacher”, selected performance. Regional origin unspecified.",
  },
  STUDENT: {
    caption: "Student",
    category: "Education",
    aliases: ["student", "students", "vidyarthi", "विद्यार्थी", "छात्र"],
    reference: "https://www.youtube.com/watch?v=EfEk1WUTZbw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Student”, selected performance. Regional origin unspecified.",
  },
  HOME: {
    caption: "Home",
    category: "Places",
    aliases: ["home", "house", "ghar", "घर"],
    reference: "https://www.youtube.com/watch?v=U--0FZU2bDg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “House, home”, selected performance. Regional origin unspecified.",
  },
  SCHOOL: {
    caption: "School",
    category: "Education",
    aliases: ["school", "स्कूल", "विद्यालय", "vidyalaya"],
    reference: "https://www.youtube.com/watch?v=_UQrz5J8Ook",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “School”, selected performance. Regional origin unspecified.",
  },
  COLLEGE: {
    caption: "College",
    category: "Education",
    aliases: ["college", "कॉलेज", "महाविद्यालय"],
    reference: "https://www.youtube.com/watch?v=CNnZQINfB8E",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “College”, selected performance. Regional origin unspecified.",
  },
  OFFICE: {
    caption: "Office",
    category: "Places",
    aliases: ["office", "daftar", "दफ्तर", "ऑफिस"],
    reference: "https://www.youtube.com/watch?v=8gAE5cho4ck",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Office”, selected performance. Regional origin unspecified.",
  },
  HOSPITAL: {
    caption: "Hospital",
    category: "Places",
    aliases: ["hospital", "aspatal", "asptal", "अस्पताल"],
    reference: "https://www.youtube.com/watch?v=QPwNEJn87pI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Hospital”, selected performance. Regional origin unspecified.",
  },
  TOILET: {
    caption: "Toilet",
    category: "Places",
    aliases: [
      "toilet",
      "restroom",
      "washroom",
      "bathroom",
      "शौचालय",
      "टॉयलेट",
      "shauchalay",
    ],
    reference: "https://www.youtube.com/watch?v=p8-zJttOAKc",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Toilet-1”, selected performance. Regional origin unspecified.",
  },
  MARKET: {
    caption: "Market",
    category: "Places",
    aliases: ["market", "bazaar", "bazar", "बाज़ार", "बाजार"],
    reference: "https://www.youtube.com/watch?v=YW3Kif98Oow",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Market”, selected performance. Regional origin unspecified.",
  },
  BANK: {
    caption: "Bank",
    category: "Places",
    aliases: ["bank", "बैंक"],
    reference: "https://www.youtube.com/watch?v=JTTju6PK-KQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Bank (sign 1)”, selected performance. Regional origin unspecified.",
  },
  RESTAURANT: {
    caption: "Restaurant",
    category: "Places",
    aliases: ["restaurant", "रेस्तरां", "रेस्टोरेंट"],
    reference: "https://www.youtube.com/watch?v=ioqbhTiIwL0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Restaurant”, selected performance. Regional origin unspecified.",
  },
  STATION: {
    caption: "Station",
    category: "Places",
    aliases: ["station", "स्टेशन"],
    reference: "https://www.youtube.com/watch?v=kV72VpKt6Is",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Station”, selected performance. Regional origin unspecified.",
  },
  CITY: {
    caption: "City",
    category: "Places",
    aliases: ["city", "town", "shehar", "shahar", "शहर"],
    reference: "https://www.youtube.com/watch?v=URA2L-D-MAQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “City sign 1”, selected performance. Regional origin unspecified.",
  },
  VILLAGE: {
    caption: "Village",
    category: "Places",
    aliases: ["village", "gaon", "गाँव", "गांव"],
    reference: "https://www.youtube.com/watch?v=sTrWqNmE5HA",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Village (sign 1)”, selected performance. Regional origin unspecified.",
  },
  COUNTRY: {
    caption: "Country",
    category: "Places",
    aliases: ["country", "desh", "देश"],
    reference: "https://www.youtube.com/watch?v=Qb3nTAfOz2Q",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Country”, selected performance. Regional origin unspecified.",
  },
  INDIA: {
    caption: "India",
    category: "Places",
    aliases: ["india", "bharat", "भारत", "हिंदुस्तान", "hindustan"],
    reference: "https://www.youtube.com/watch?v=hjbpSOoOBmw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “India sign 1”, selected performance. Regional origin unspecified.",
  },
  TIME: {
    caption: "Time",
    category: "Time",
    aliases: ["time", "samay", "waqt", "समय", "वक्त"],
    reference: "https://www.youtube.com/watch?v=vE_hLelUl-4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Time”, selected performance. Regional origin unspecified.",
  },
  TODAY: {
    caption: "Today",
    category: "Time",
    aliases: ["today", "aaj", "आज"],
    reference: "https://www.youtube.com/watch?v=Iji2l3tYxHc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Today”, selected performance. Regional origin unspecified.",
  },
  YESTERDAY: {
    caption: "Yesterday",
    category: "Time",
    aliases: ["yesterday", "beeta kal", "बीता कल", "बीते कल"],
    reference: "https://www.youtube.com/watch?v=3fKtgE9aQso",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Yesterday”, selected performance. Regional origin unspecified.",
  },
  NOW: {
    caption: "Now",
    category: "Time",
    aliases: ["now", "ab", "abhi", "अभी", "अब"],
    reference: "https://www.youtube.com/watch?v=I4ZsuU5C6aw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Now, right now”, selected performance. Regional origin unspecified.",
  },
  LATER: {
    caption: "Later",
    category: "Time",
    aliases: ["later", "baad mein", "बाद में"],
    reference: "https://www.youtube.com/watch?v=99zpbEIHbbY",
    publisher: "WinVinaya",
    variant:
      "WinVinaya “Later”, selected performance. Regional origin unspecified.",
  },
  BEFORE: {
    caption: "Before",
    category: "Time",
    aliases: ["before", "pehle", "pahle", "पहले"],
    reference: "https://www.youtube.com/watch?v=pwmFabvAS3k",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Before (sign 1)”, selected performance. Regional origin unspecified.",
  },
  DAY: {
    caption: "Day",
    category: "Time",
    aliases: ["day", "din", "दिन"],
    reference: "https://www.youtube.com/watch?v=v_HmgeH-ABo",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Day (sign 1)”, selected performance. Regional origin unspecified.",
  },
  NIGHT: {
    caption: "Night",
    category: "Time",
    aliases: ["night", "raat", "rat", "रात"],
    reference: "https://www.youtube.com/watch?v=rayOhAZhd2k",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Night”, selected performance. Regional origin unspecified.",
  },
  EVENING: {
    caption: "Evening",
    category: "Time",
    aliases: ["evening", "shaam", "sham", "शाम"],
    reference: "https://www.youtube.com/watch?v=vB72KncjZis",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Evening”, selected performance. Regional origin unspecified.",
  },
  WEEK: {
    caption: "Week",
    category: "Time",
    aliases: ["week", "weeks", "hafta", "हफ्ता", "सप्ताह", "saptah"],
    reference: "https://www.youtube.com/watch?v=EFuaKRVN4Yw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Week, one week (sign 1)”, selected performance. Regional origin unspecified.",
  },
  MONTH: {
    caption: "Month",
    category: "Time",
    aliases: ["month", "months", "mahina", "महीना", "महीने"],
    reference: "https://www.youtube.com/watch?v=Mbd9TS2cITU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Month (sign 1)”, selected performance. Regional origin unspecified.",
  },
  YEAR: {
    caption: "Year",
    category: "Time",
    aliases: ["year", "years", "saal", "sal", "साल", "वर्ष", "varsh"],
    reference: "https://www.youtube.com/watch?v=oMptigXjs8w",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Year”, selected performance. Regional origin unspecified.",
  },
  MINUTE: {
    caption: "Minute",
    category: "Time",
    aliases: ["minute", "minutes", "minat", "मिनट"],
    reference: "https://www.youtube.com/watch?v=EDW7RoRvZOg",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Minute”, selected performance. Regional origin unspecified.",
  },
  HOUR: {
    caption: "Hour",
    category: "Time",
    aliases: ["hour", "hours", "ghanta", "घंटा", "घंटे"],
    reference: "https://www.youtube.com/watch?v=fNAwhyttX0Y",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Hour”, selected performance. Regional origin unspecified.",
  },
  BIRTHDAY: {
    caption: "Birthday",
    category: "Time",
    aliases: ["birthday", "janamdin", "janmadin", "जन्मदिन"],
    reference: "https://www.youtube.com/watch?v=T41OsrviQCY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Birthday”, selected performance. Regional origin unspecified.",
  },
  MONEY: {
    caption: "Money",
    category: "Money",
    aliases: [
      "money",
      "rupee",
      "rupees",
      "paise",
      "paisa",
      "पैसे",
      "पैसा",
      "रुपये",
      "rupaye",
    ],
    reference: "https://www.youtube.com/watch?v=NZwNyVXvpTo",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Money”, selected performance. Regional origin unspecified.",
  },
  PRICE: {
    caption: "Price",
    category: "Money",
    aliases: ["price", "cost", "keemat", "kimat", "कीमत"],
    reference: "https://www.youtube.com/watch?v=s5cimY-et2g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Price”, selected performance. Regional origin unspecified.",
  },
  BUY: {
    caption: "Buy",
    category: "Money",
    aliases: ["buy", "purchase", "khareed", "kharid", "खरीद", "खरीदना"],
    reference: "https://www.youtube.com/watch?v=wyu_qsxDouM",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Buy”, selected performance. Regional origin unspecified.",
  },
  SELL: {
    caption: "Sell",
    category: "Money",
    aliases: ["sell", "bech", "bechna", "बेच", "बेचना"],
    reference: "https://www.youtube.com/watch?v=w8RSWGCRPDg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sell”, selected performance. Regional origin unspecified.",
  },
  PAY: {
    caption: "Pay",
    category: "Money",
    aliases: ["pay", "payment", "bhugtan", "भुगतान"],
    reference: "https://www.youtube.com/watch?v=jypsSrTTBTM",
    publisher: "ISLRTC",
    variant: "ISLRTC “Pay”, selected performance. Regional origin unspecified.",
  },
  TICKET: {
    caption: "Ticket",
    category: "Travel",
    aliases: ["ticket", "tickets", "tikat", "टिकट"],
    reference: "https://www.youtube.com/watch?v=rmgyo8yyqfo",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Ticket”, selected performance. Regional origin unspecified.",
  },
  BUS: {
    caption: "Bus",
    category: "Travel",
    aliases: ["bus", "buses", "बस"],
    reference: "https://www.youtube.com/watch?v=HufgJPpb1kQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Bus (sign 1)”, selected performance. Regional origin unspecified.",
  },
  TRAIN: {
    caption: "Train",
    category: "Travel",
    aliases: ["train", "rail", "ट्रेन", "रेल", "रेलगाड़ी", "railgadi"],
    reference: "https://www.youtube.com/watch?v=X6ZfXYmVdZY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Train (sign 1)”, selected performance. Regional origin unspecified.",
  },
  CAR: {
    caption: "Car",
    category: "Travel",
    aliases: ["car", "cars", "gaadi", "gadi", "कार", "गाड़ी"],
    reference: "https://www.youtube.com/watch?v=SUGgjeP54CQ",
    publisher: "ISLRTC",
    variant: "ISLRTC “Car”, selected performance. Regional origin unspecified.",
  },
  BICYCLE: {
    caption: "Bicycle",
    category: "Travel",
    aliases: ["bicycle", "cycle", "साइकिल"],
    reference: "https://www.youtube.com/watch?v=N4NevefkpsQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Cycle”, selected performance. Regional origin unspecified.",
  },
  ROAD: {
    caption: "Road",
    category: "Travel",
    aliases: ["road", "street", "sadak", "सड़क", "रास्ता", "rasta"],
    reference: "https://www.youtube.com/watch?v=ebmhe4dOwOw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Road”, selected performance. Regional origin unspecified.",
  },
  LEFT: {
    caption: "Left",
    category: "Location",
    aliases: ["left", "left side", "baaye", "baayen", "बाएँ", "बाएं"],
    reference: "https://www.youtube.com/watch?v=v9-8p5C-CRU",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Left”, selected performance. Regional origin unspecified.",
  },
  RIGHT: {
    caption: "Right",
    category: "Location",
    aliases: ["right", "right side", "daaye", "daayen", "दाएँ", "दाएं"],
    reference: "https://www.youtube.com/watch?v=VC_lTWT1HXU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Right”, selected performance. Regional origin unspecified.",
  },
  NEAR: {
    caption: "Near",
    category: "Location",
    aliases: ["near", "nearby", "nazdeek", "नज़दीक", "नजदीक"],
    reference: "https://www.youtube.com/watch?v=vgtE5_6_VD4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Near, nearby, close by”, selected performance. Regional origin unspecified.",
  },
  FAR: {
    caption: "Far",
    category: "Location",
    aliases: ["far", "dur", "duur", "दूर"],
    reference: "https://www.youtube.com/watch?v=1NJDbR20l4Q",
    publisher: "ISLRTC",
    variant: "ISLRTC “Far”, selected performance. Regional origin unspecified.",
  },
  INSIDE: {
    caption: "Inside",
    category: "Location",
    aliases: ["inside", "in", "mein", "में", "andar", "अंदर", "अन्दर"],
    reference: "https://www.youtube.com/watch?v=2IGopEPe4kM",
    publisher: "ISLRTC",
    variant: "ISLRTC “In”, selected performance. Regional origin unspecified.",
  },
  OUTSIDE: {
    caption: "Outside",
    category: "Location",
    aliases: ["outside", "out", "bahar", "बाहर"],
    reference: "https://www.youtube.com/watch?v=KNZbdGWxDfw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Out, outside”, selected performance. Regional origin unspecified.",
  },
  UP: {
    caption: "Up",
    category: "Location",
    aliases: ["up", "above", "upar", "ऊपर"],
    reference: "https://www.youtube.com/watch?v=IV8-GgMjOzM",
    publisher: "ISLRTC",
    variant: "ISLRTC “Up”, selected performance. Regional origin unspecified.",
  },
  DOWN: {
    caption: "Down",
    category: "Location",
    aliases: ["down", "below", "neeche", "niche", "नीचे"],
    reference: "https://www.youtube.com/watch?v=3BJDzOlCGcc",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Down”, selected performance. Regional origin unspecified.",
  },
  OPEN: {
    caption: "Open",
    category: "Actions",
    aliases: ["open", "khol", "kholo", "खोल", "खोलो", "खोलिए"],
    reference: "https://www.youtube.com/watch?v=uGjEbNgtauE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Open (sign 1)”, selected performance. Regional origin unspecified.",
  },
  CLOSE: {
    caption: "Close",
    category: "Actions",
    aliases: ["close", "shut", "band", "बंद", "बन्द"],
    reference: "https://www.youtube.com/watch?v=WEnejEf0veY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Close”, selected performance. Regional origin unspecified.",
  },
  DOOR: {
    caption: "Door",
    category: "Objects",
    aliases: ["door", "darwaza", "darwaja", "दरवाजा", "दरवाज़ा"],
    reference: "https://www.youtube.com/watch?v=EXJmDDFi-5g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Door”, selected performance. Regional origin unspecified.",
  },
  WINDOW: {
    caption: "Window",
    category: "Objects",
    aliases: ["window", "khidki", "खिड़की"],
    reference: "https://www.youtube.com/watch?v=IGLajxnXGIU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Window”, selected performance. Regional origin unspecified.",
  },
  CHAIR: {
    caption: "Chair",
    category: "Objects",
    aliases: ["chair", "kursi", "कुर्सी"],
    reference: "https://www.youtube.com/watch?v=4fU0DaBpOMU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Chair”, selected performance. Regional origin unspecified.",
  },
  TABLE: {
    caption: "Table",
    category: "Objects",
    aliases: ["table", "desk", "mez", "मेज", "मेज़"],
    reference: "https://www.youtube.com/watch?v=YQflbkaOx2g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Table, desk”, selected performance. Regional origin unspecified.",
  },
  BED: {
    caption: "Bed",
    category: "Objects",
    aliases: ["bed", "bistar", "बिस्तर", "पलंग", "palang"],
    reference: "https://www.youtube.com/watch?v=PWuJv2FHsvA",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Bed”, selected performance. Regional origin unspecified.",
  },
  PHONE: {
    caption: "Phone",
    category: "Objects",
    aliases: [
      "phone",
      "mobile",
      "mobile phone",
      "telephone",
      "फोन",
      "फ़ोन",
      "मोबाइल",
    ],
    reference: "https://www.youtube.com/watch?v=1IVmX0dfoUY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Phone”, selected performance. Regional origin unspecified.",
  },
  COMPUTER: {
    caption: "Computer",
    category: "Objects",
    aliases: ["computer", "laptop", "कंप्यूटर", "कम्प्यूटर", "लैपटॉप"],
    reference: "https://www.youtube.com/watch?v=4epyVRUXIWA",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Computer”, selected performance. Regional origin unspecified.",
  },
  INTERNET: {
    caption: "Internet",
    category: "Objects",
    aliases: ["internet", "इंटरनेट"],
    reference: "https://www.youtube.com/watch?v=Zj_vIX40c4U",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Internet”, selected performance. Regional origin unspecified.",
  },
  EAT: {
    caption: "Eat",
    category: "Food",
    aliases: ["eat", "eating", "khao", "khaiye", "खाओ", "खाइए", "खाना खाना"],
    reference: "https://www.youtube.com/watch?v=Cgs1MibMXJ0",
    publisher: "ISLRTC",
    variant: "ISLRTC “Eat”, selected performance. Regional origin unspecified.",
  },
  DRINK: {
    caption: "Drink",
    category: "Food",
    aliases: ["drink", "drinking", "piyo", "pijiye", "पीना", "पियो", "पीजिए"],
    reference: "https://www.youtube.com/watch?v=0HcbAAaV73Y",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Drink”, selected performance. Regional origin unspecified.",
  },
  BREAD: {
    caption: "Bread",
    category: "Food",
    aliases: ["bread", "ब्रेड"],
    reference: "https://www.youtube.com/watch?v=MNCeezFR_YI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Bread”, selected performance. Regional origin unspecified.",
  },
  RICE: {
    caption: "Rice",
    category: "Food",
    aliases: ["rice", "chawal", "चावल"],
    reference: "https://www.youtube.com/watch?v=ds5lPKnltQc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Rice”, selected performance. Regional origin unspecified.",
  },
  FRUIT: {
    caption: "Fruit",
    category: "Food",
    aliases: ["fruit", "fruits", "phal", "fal", "फल"],
    reference: "https://www.youtube.com/watch?v=oeH2BtfiHVI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Fruits”, selected performance. Regional origin unspecified.",
  },
  VEGETABLE: {
    caption: "Vegetable",
    category: "Food",
    aliases: ["vegetable", "vegetables", "sabzi", "sabji", "सब्जी", "सब्ज़ी"],
    reference: "https://www.youtube.com/watch?v=cJ4I6c7G3Z8",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Vegetables”, selected performance. Regional origin unspecified.",
  },
  APPLE: {
    caption: "Apple",
    category: "Food",
    aliases: ["apple", "apples", "seb", "सेब"],
    reference: "https://www.youtube.com/watch?v=nuYcIMq8e5U",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Apple”, selected performance. Regional origin unspecified.",
  },
  BANANA: {
    caption: "Banana",
    category: "Food",
    aliases: ["banana", "bananas", "kela", "केला"],
    reference: "https://www.youtube.com/watch?v=GYVZ3VpzJRI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Banana”, selected performance. Regional origin unspecified.",
  },
  SUGAR: {
    caption: "Sugar",
    category: "Food",
    aliases: ["sugar", "cheeni", "chini", "चीनी", "शक्कर", "shakkar"],
    reference: "https://www.youtube.com/watch?v=knDXwoLESEc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sugar”, selected performance. Regional origin unspecified.",
  },
  SALT: {
    caption: "Salt",
    category: "Food",
    aliases: ["salt", "namak", "नमक"],
    reference: "https://www.youtube.com/watch?v=7EWF3Rsjn6Y",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Salt”, selected performance. Regional origin unspecified.",
  },
  COFFEE: {
    caption: "Coffee",
    category: "Food",
    aliases: ["coffee", "कॉफी", "कॉफ़ी"],
    reference: "https://www.youtube.com/watch?v=JmsjCb19HB4",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Coffee”, selected performance. Regional origin unspecified.",
  },
  JUICE: {
    caption: "Juice",
    category: "Food",
    aliases: ["juice", "ras", "रस", "जूस"],
    reference: "https://www.youtube.com/watch?v=dSF64aB7oIs",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Juice”, selected performance. Regional origin unspecified.",
  },
  BREAKFAST: {
    caption: "Breakfast",
    category: "Food",
    aliases: ["breakfast", "nashta", "naashta", "नाश्ता"],
    reference: "https://www.youtube.com/watch?v=JeJLv2tM3nY",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Breakfast”, selected performance. Regional origin unspecified.",
  },
  LUNCH: {
    caption: "Lunch",
    category: "Food",
    aliases: ["lunch", "दोपहर का खाना", "dopahar ka khana"],
    reference: "https://www.youtube.com/watch?v=1vpIZUFKZpQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Lunch”, selected performance. Regional origin unspecified.",
  },
  DINNER: {
    caption: "Dinner",
    category: "Food",
    aliases: ["dinner", "रात का खाना", "raat ka khana"],
    reference: "https://www.youtube.com/watch?v=-a0-goHN-rQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Dinner”, selected performance. Regional origin unspecified.",
  },
  ZERO: {
    caption: "0",
    category: "Numbers",
    aliases: ["zero", "0", "०", "shunya", "शून्य"],
    reference: "https://www.youtube.com/watch?v=pwGHjBM_o0A",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “0 zero”, selected performance. Regional origin unspecified.",
  },
  ONE: {
    caption: "1",
    category: "Numbers",
    aliases: ["one", "1", "१", "ek", "एक"],
    reference: "https://www.youtube.com/watch?v=lH6pT7nQb9A",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “1 one”, selected performance. Regional origin unspecified.",
  },
  TWO: {
    caption: "2",
    category: "Numbers",
    aliases: ["two", "2", "२", "do", "दो"],
    reference: "https://www.youtube.com/watch?v=MhHOduyqKv4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “2 two”, selected performance. Regional origin unspecified.",
  },
  FOUR: {
    caption: "4",
    category: "Numbers",
    aliases: ["four", "4", "४", "chaar", "char", "चार"],
    reference: "https://www.youtube.com/watch?v=ouQmvo795rE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “4 four”, selected performance. Regional origin unspecified.",
  },
  FIVE: {
    caption: "5",
    category: "Numbers",
    aliases: ["five", "5", "५", "paanch", "panch", "पाँच", "पांच"],
    reference: "https://www.youtube.com/watch?v=BYnUpQfk3Ts",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “5 five”, selected performance. Regional origin unspecified.",
  },
  SIX: {
    caption: "6",
    category: "Numbers",
    aliases: ["six", "6", "६", "chhe", "छह"],
    reference: "https://www.youtube.com/watch?v=T6vd9Criu48",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “6 six”, selected performance. Regional origin unspecified.",
  },
  SEVEN: {
    caption: "7",
    category: "Numbers",
    aliases: ["seven", "7", "७", "saat", "सात"],
    reference: "https://www.youtube.com/watch?v=MZZ52lsCfSw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “7 seven”, selected performance. Regional origin unspecified.",
  },
  EIGHT: {
    caption: "8",
    category: "Numbers",
    aliases: ["eight", "8", "८", "aath", "आठ"],
    reference: "https://www.youtube.com/watch?v=l_QL6DBEeFk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “8 eight”, selected performance. Regional origin unspecified.",
  },
  NINE: {
    caption: "9",
    category: "Numbers",
    aliases: ["nine", "9", "९", "nau", "नौ"],
    reference: "https://www.youtube.com/watch?v=-NQKa7Pmhx4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “9 nine”, selected performance. Regional origin unspecified.",
  },
  TEN: {
    caption: "10",
    category: "Numbers",
    aliases: ["ten", "10", "१०", "das", "दस"],
    reference: "https://www.youtube.com/watch?v=eSFyfkFVTIU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “10 ten”, selected performance. Regional origin unspecified.",
  },
  HE: {
    caption: "He",
    category: "People",
    aliases: ["he", "him", "his", "वह", "wo", "vo", "वो"],
    reference: "https://www.youtube.com/watch?v=DrNfHyG38aw",
    publisher: "ISLRTC",
    variant: "ISLRTC “He”, selected performance. Regional origin unspecified.",
  },
  SHE: {
    caption: "She",
    category: "People",
    aliases: ["she", "her", "वह महिला"],
    reference: "https://www.youtube.com/watch?v=GGc4VrmWcBg",
    publisher: "ISLRTC",
    variant: "ISLRTC “She”, selected performance. Regional origin unspecified.",
  },
};
