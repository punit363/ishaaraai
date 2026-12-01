// Healthcare dictionary entries. Original experimental motion studies are in healthcare-motions.ts.
// Source links identify variants; they do not imply permission to redistribute reference media.
import type { ConversationSign } from "./conversation";

export const healthcareSigns: Record<string, ConversationSign> = {
  NURSE: {
    caption: "Nurse",
    category: "Healthcare / Staff",
    aliases: ["nurse", "nurses", "nursing", "नर्स"],
    reference: "https://www.youtube.com/watch?v=IBYqJ-C2FsA",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Nurse (sign 1)”, selected performance. Regional origin unspecified.",
  },
  SURGEON: {
    caption: "Surgeon",
    category: "Healthcare / Staff",
    aliases: ["surgeon", "सर्जन"],
    reference: "https://www.youtube.com/watch?v=IijA65GKXKc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Surgeon (sign 2)”, selected performance. Regional origin unspecified.",
  },
  DENTIST: {
    caption: "Dentist",
    category: "Healthcare / Staff",
    aliases: ["dentist", "दंत चिकित्सक", "दांतों के डॉक्टर", "dant ke doctor"],
    reference: "https://www.youtube.com/watch?v=f3G5CkpxwU0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Dentist”, selected performance. Regional origin unspecified.",
  },
  PHARMACIST: {
    caption: "Pharmacist",
    category: "Healthcare / Staff",
    aliases: ["pharmacist", "फार्मासिस्ट"],
    reference: "https://www.youtube.com/watch?v=k-WaxvAgxrU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Pharmacist”, selected performance. Regional origin unspecified.",
  },
  INTERPRETER: {
    caption: "Interpreter",
    category: "Healthcare / Staff",
    aliases: ["interpreter", "interpret", "दुभाषिया", "dubhashiya"],
    reference: "https://www.youtube.com/watch?v=IctKxBrrjJI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Interpret, interpreter”, selected performance. Regional origin unspecified.",
  },
  THERAPIST: {
    caption: "Therapist",
    category: "Healthcare / Staff",
    aliases: ["therapist", "थेरेपिस्ट"],
    reference: "https://www.youtube.com/watch?v=hE7vldqpDGk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Therapist”, selected performance. Regional origin unspecified.",
  },
  APPOINTMENT: {
    caption: "Appointment",
    category: "Healthcare / Hospital visit",
    aliases: ["appointment", "appointments", "अपॉइंटमेंट", "अपाइंटमेंट"],
    reference: "https://www.youtube.com/watch?v=c4HojUA2FGE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Appointment (sign 1)”, selected performance. Regional origin unspecified.",
  },
  PRESCRIPTION: {
    caption: "Prescription",
    category: "Healthcare / Hospital visit",
    aliases: ["prescription", "prescriptions", "दवा का पर्चा", "dawa ka parcha"],
    reference: "https://www.youtube.com/watch?v=nT_QwhsDXR0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Prescription (sign 1)”, selected performance. Regional origin unspecified.",
  },
  QUEUE: {
    caption: "Queue",
    category: "Healthcare / Hospital visit",
    aliases: ["queue", "कतार", "katar", "line mein"],
    reference: "https://www.youtube.com/watch?v=4mzBkoNvj34",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Queue”, selected performance. Regional origin unspecified.",
  },
  BILL: {
    caption: "Bill",
    category: "Healthcare / Hospital visit",
    aliases: ["bill", "bills", "बिल"],
    reference: "https://www.youtube.com/watch?v=TPdAyuJYQtE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Bill (sign 1)”, selected performance. Regional origin unspecified.",
  },
  RECEIPT: {
    caption: "Receipt",
    category: "Healthcare / Hospital visit",
    aliases: ["receipt", "receipts", "रसीद", "rasid", "raseed"],
    reference: "https://www.youtube.com/watch?v=0PwKF0pTwpg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Receipt”, selected performance. Regional origin unspecified.",
  },
  REPORT: {
    caption: "Report",
    category: "Healthcare / Hospital visit",
    aliases: ["report", "reports", "रिपोर्ट"],
    reference: "https://www.youtube.com/watch?v=CasOkkSNwmA",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Report”, selected performance. Regional origin unspecified.",
  },
  DOCUMENT: {
    caption: "Document",
    category: "Healthcare / Hospital visit",
    aliases: ["document", "documents", "दस्तावेज", "दस्तावेज़", "dastavez"],
    reference: "https://www.youtube.com/watch?v=pNiWeRZM59o",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Document”, selected performance. Regional origin unspecified.",
  },
  INSURANCE: {
    caption: "Insurance",
    category: "Healthcare / Hospital visit",
    aliases: ["insurance", "बीमा", "bima", "beema"],
    reference: "https://www.youtube.com/watch?v=wFVLswbyZOc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Insurance”, selected performance. Regional origin unspecified.",
  },
  WARD: {
    caption: "Ward",
    category: "Healthcare / Hospital visit",
    aliases: ["ward", "वार्ड"],
    reference: "https://www.youtube.com/watch?v=3KqRPRIn4Ww",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Ward”, selected performance. Regional origin unspecified.",
  },
  CLINIC: {
    caption: "Clinic",
    category: "Healthcare / Hospital visit",
    aliases: ["clinic", "क्लिनिक"],
    reference: "https://www.youtube.com/watch?v=D20jrJs_BNQ",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Clinic”, selected performance. Regional origin unspecified.",
  },
  LAB: {
    caption: "Laboratory",
    category: "Healthcare / Hospital visit",
    aliases: ["lab", "laboratory", "laboratary", "लैब", "प्रयोगशाला"],
    reference: "https://www.youtube.com/watch?v=2HZkAQx4QXg",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Laboratary”, selected performance. Regional origin unspecified.",
  },
  AMBULANCE: {
    caption: "Ambulance",
    category: "Healthcare / Emergency",
    aliases: ["ambulance", "एम्बुलेंस", "एंबुलेंस"],
    reference: "https://www.youtube.com/watch?v=RQEHiQQ25bY",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Ambulance”, selected performance. Regional origin unspecified.",
  },
  EMERGENCY: {
    caption: "Emergency",
    category: "Healthcare / Emergency",
    aliases: ["emergency", "urgent", "आपातकाल", "इमरजेंसी", "aapatkal"],
    reference: "https://www.youtube.com/watch?v=hnwJMWsU8tg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Emergency”, selected performance. Regional origin unspecified.",
  },
  ACCIDENT: {
    caption: "Accident",
    category: "Healthcare / Emergency",
    aliases: ["accident", "दुर्घटना", "हादसा", "durghatna", "hadsa"],
    reference: "https://www.youtube.com/watch?v=Ykv_2L4-7RY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Accident”, selected performance. Regional origin unspecified.",
  },
  COUGH: {
    caption: "Cough",
    category: "Healthcare / Symptoms",
    aliases: [
      "cough",
      "coughing",
      "खांसी",
      "खाँसी",
      "khansi",
      "khaansi",
      "khasi",
    ],
    reference: "https://www.youtube.com/watch?v=w163zAc0RYM",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Cough”, selected performance. Regional origin unspecified.",
  },
  "COMMON-COLD": {
    caption: "Cold (illness)",
    category: "Healthcare / Symptoms",
    aliases: [
      "common cold",
      "runny nose",
      "cold illness",
      "सर्दी",
      "जुकाम",
      "ज़ुकाम",
      "sardi",
      "zukam",
      "zukaam",
    ],
    reference: "https://www.youtube.com/watch?v=UoONuBxuPLg",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Cold”, selected performance. Regional origin unspecified.",
  },
  HEADACHE: {
    caption: "Headache",
    category: "Healthcare / Symptoms",
    aliases: [
      "headache",
      "headaches",
      "सिरदर्द",
      "सिर दर्द",
      "sir dard",
      "sirdard",
    ],
    reference: "https://www.youtube.com/watch?v=u3ob1cSy0fk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Headache”, selected performance. Regional origin unspecified.",
  },
  VOMIT: {
    caption: "Vomit",
    category: "Healthcare / Symptoms",
    aliases: [
      "vomit",
      "vomiting",
      "उल्टी",
      "उल्टियाँ",
      "ulti",
      "ultee",
      "ultiyan",
    ],
    reference: "https://www.youtube.com/watch?v=NMnARovUYLw",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Vomit”, selected performance. Regional origin unspecified.",
  },
  DIZZY: {
    caption: "Dizzy",
    category: "Healthcare / Symptoms",
    aliases: ["dizzy", "dizziness", "चक्कर", "chakkar", "chakar"],
    reference: "https://www.youtube.com/watch?v=Mr30rM7vf4Q",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Dizzy”, selected performance. Regional origin unspecified.",
  },
  FAINT: {
    caption: "Faint",
    category: "Healthcare / Symptoms",
    aliases: [
      "faint",
      "fainted",
      "fainting",
      "pass out",
      "unconscious",
      "बेहोश",
      "behosh",
      "behoshi",
    ],
    reference: "https://www.youtube.com/watch?v=eHn7-E8j3II",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Faint, pass out, lose consciousness”, selected performance. Regional origin unspecified.",
  },
  SWELLING: {
    caption: "Swelling",
    category: "Healthcare / Symptoms",
    aliases: ["swelling", "swollen", "सूजन", "sujan", "soojan"],
    reference: "https://www.youtube.com/watch?v=GEhDb55rdFc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Swelling”, selected performance. Regional origin unspecified.",
  },
  ALLERGY: {
    caption: "Allergy",
    category: "Healthcare / Symptoms",
    aliases: ["allergy", "allergies", "allergic", "एलर्जी", "allergi"],
    reference: "https://www.youtube.com/watch?v=q_HxcWofEZU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Allergy”, selected performance. Regional origin unspecified.",
  },
  WEAK: {
    caption: "Weak",
    category: "Healthcare / Symptoms",
    aliases: [
      "weak",
      "weakness",
      "कमजोर",
      "कमज़ोर",
      "कमजोरी",
      "kamzor",
      "kamzori",
    ],
    reference: "https://www.youtube.com/watch?v=KtYQWbd8c2c",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Weak (sign 1)”, selected performance. Regional origin unspecified.",
  },
  DIARRHEA: {
    caption: "Diarrhea",
    category: "Healthcare / Symptoms",
    aliases: [
      "diarrhea",
      "diarrhoea",
      "loose motions",
      "loose motion",
      "दस्त",
      "dast",
    ],
    reference: "https://www.youtube.com/watch?v=XWwz6oS8uz8",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Diarrhea”, selected performance. Regional origin unspecified.",
  },
  CONSTIPATION: {
    caption: "Constipation",
    category: "Healthcare / Symptoms",
    aliases: ["constipation", "constipated", "कब्ज", "कब्ज़", "kabz", "kabj"],
    reference: "https://www.youtube.com/watch?v=5xu0SuMmNYs",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Constipation”, selected performance. Regional origin unspecified.",
  },
  SNEEZE: {
    caption: "Sneeze",
    category: "Healthcare / Symptoms",
    aliases: ["sneeze", "sneezing", "छींक", "छींकना", "chheenk", "cheenk"],
    reference: "https://www.youtube.com/watch?v=ATKh95NOBbY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sneeze”, selected performance. Regional origin unspecified.",
  },
  SWEAT: {
    caption: "Sweat",
    category: "Healthcare / Symptoms",
    aliases: ["sweat", "sweating", "पसीना", "pasina", "paseena"],
    reference: "https://www.youtube.com/watch?v=YYMy75KpmJk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sweat”, selected performance. Regional origin unspecified.",
  },
  SYMPTOM: {
    caption: "Symptom",
    category: "Healthcare / Symptoms",
    aliases: ["symptom", "symptoms", "लक्षण", "lakshan"],
    reference: "https://www.youtube.com/watch?v=X7ztn5I1EIc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Symptom”, selected performance. Regional origin unspecified.",
  },
  INJURY: {
    caption: "Injury",
    category: "Healthcare / Emergency",
    aliases: ["injury", "injured", "चोट", "chot"],
    reference: "https://www.youtube.com/watch?v=xSAoWBeLvfo",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Injury”, selected performance. Regional origin unspecified.",
  },
  DEHYDRATION: {
    caption: "Dehydration",
    category: "Healthcare / Symptoms",
    aliases: [
      "dehydration",
      "dehydrated",
      "निर्जलीकरण",
      "पानी की कमी",
      "pani ki kami",
    ],
    reference: "https://www.youtube.com/watch?v=Ph_mrqzaFY0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Dehydration”, selected performance. Regional origin unspecified.",
  },
  BREATHE: {
    caption: "Breathe",
    category: "Healthcare / Symptoms",
    aliases: ["breathe", "breathing", "breath", "सांस", "साँस", "saans", "sans"],
    reference: "https://www.youtube.com/watch?v=2praG1zS_-c",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Breathe”, selected performance. Regional origin unspecified.",
  },
  CHEST: {
    caption: "Chest",
    category: "Healthcare / Body",
    aliases: ["chest", "छाती", "सीना", "chhati", "chati", "seena"],
    reference: "https://www.youtube.com/watch?v=ddanfdSlKGA",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Chest”, selected performance. Regional origin unspecified.",
  },
  HEART: {
    caption: "Heart",
    category: "Healthcare / Body",
    aliases: ["heart", "दिल", "हृदय", "dil", "hriday"],
    reference: "https://www.youtube.com/watch?v=BlLdXC8n5Ao",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Heart”, selected performance. Regional origin unspecified.",
  },
  HEAD: {
    caption: "Head",
    category: "Healthcare / Body",
    aliases: ["head", "सिर", "sir"],
    reference: "https://www.youtube.com/watch?v=nD1AtvfpjBo",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Head”, selected performance. Regional origin unspecified.",
  },
  EYE: {
    caption: "Eye",
    category: "Healthcare / Body",
    aliases: [
      "eye",
      "eyes",
      "आंख",
      "आँख",
      "आंखें",
      "आँखें",
      "aankh",
      "ankh",
      "aankhen",
    ],
    reference: "https://www.youtube.com/watch?v=w0Z2yfGcCW8",
    publisher: "ISLRTC",
    variant: "ISLRTC “Eye”, selected performance. Regional origin unspecified.",
  },
  EAR: {
    caption: "Ear",
    category: "Healthcare / Body",
    aliases: ["ear", "ears", "कान", "kaan", "kan"],
    reference: "https://www.youtube.com/watch?v=3jg1TpRzkGs",
    publisher: "ISLRTC",
    variant: "ISLRTC “Ear”, selected performance. Regional origin unspecified.",
  },
  NOSE: {
    caption: "Nose",
    category: "Healthcare / Body",
    aliases: ["nose", "नाक", "naak", "nak"],
    reference: "https://www.youtube.com/watch?v=dnZlTBG5Taw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Nose”, selected performance. Regional origin unspecified.",
  },
  MOUTH: {
    caption: "Mouth",
    category: "Healthcare / Body",
    aliases: ["mouth", "मुंह", "मुँह", "munh", "mooh", "muh"],
    reference: "https://www.youtube.com/watch?v=oYwBPKBX2kE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Mouth”, selected performance. Regional origin unspecified.",
  },
  TOOTH: {
    caption: "Tooth",
    category: "Healthcare / Body",
    aliases: ["tooth", "teeth", "दांत", "दाँत", "daant", "dant"],
    reference: "https://www.youtube.com/watch?v=BJPt1ZgaZ9g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Tooth”, selected performance. Regional origin unspecified.",
  },
  THROAT: {
    caption: "Throat",
    category: "Healthcare / Body",
    aliases: ["throat", "गला", "gala"],
    reference: "https://www.youtube.com/watch?v=Bc5uO2zRNJA",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Throat”, selected performance. Regional origin unspecified.",
  },
  NECK: {
    caption: "Neck",
    category: "Healthcare / Body",
    aliases: ["neck", "गर्दन", "gardan"],
    reference: "https://www.youtube.com/watch?v=EQwPLL2v2bU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Neck (sign 1)”, selected performance. Regional origin unspecified.",
  },
  SHOULDER: {
    caption: "Shoulder",
    category: "Healthcare / Body",
    aliases: ["shoulder", "shoulders", "कंधा", "कंधे", "kandha", "kandhe"],
    reference: "https://www.youtube.com/watch?v=9s0V6jNblj8",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Shoulder”, selected performance. Regional origin unspecified.",
  },
  ARM: {
    caption: "Arm",
    category: "Healthcare / Body",
    aliases: ["arm", "arms", "बांह", "बाँह", "baah", "baanh"],
    reference: "https://www.youtube.com/watch?v=c6-NB5Yrrdo",
    publisher: "ISLRTC",
    variant: "ISLRTC “Arm”, selected performance. Regional origin unspecified.",
  },
  ELBOW: {
    caption: "Elbow",
    category: "Healthcare / Body",
    aliases: ["elbow", "कोहनी", "kohni"],
    reference: "https://www.youtube.com/watch?v=1pTz3GSNi6w",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Elbow”, selected performance. Regional origin unspecified.",
  },
  HAND: {
    caption: "Hand",
    category: "Healthcare / Body",
    aliases: ["hand", "hands", "हाथ", "haath", "hath"],
    reference: "https://www.youtube.com/watch?v=GhYMzZZMMJw",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Hand”, selected performance. Regional origin unspecified.",
  },
  SKIN: {
    caption: "Skin",
    category: "Healthcare / Body",
    aliases: ["skin", "त्वचा", "tvacha", "twacha"],
    reference: "https://www.youtube.com/watch?v=V2dauMpeZ1c",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Skin”, selected performance. Regional origin unspecified.",
  },
  BONE: {
    caption: "Bone",
    category: "Healthcare / Body",
    aliases: ["bone", "bones", "हड्डी", "हड्डियाँ", "haddi", "haddiyan"],
    reference: "https://www.youtube.com/watch?v=jLr6GA-anhg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Bone”, selected performance. Regional origin unspecified.",
  },
  BLOOD: {
    caption: "Blood",
    category: "Healthcare / Body",
    aliases: ["blood", "खून", "रक्त", "khoon", "khun", "rakt"],
    reference: "https://www.youtube.com/watch?v=_z-Ry3er2_k",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Blood”, selected performance. Regional origin unspecified.",
  },
  URINE: {
    caption: "Urine",
    category: "Healthcare / Body",
    aliases: ["urine", "pee", "पेशाब", "peshab", "peshaab"],
    reference: "https://www.youtube.com/watch?v=muZYTR0Snk4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Urine”, selected performance. Regional origin unspecified.",
  },
  KIDNEY: {
    caption: "Kidney",
    category: "Healthcare / Body",
    aliases: ["kidney", "kidneys", "किडनी", "गुर्दा", "gurda"],
    reference: "https://www.youtube.com/watch?v=AFI9CRiFC5s",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Kidney”, selected performance. Regional origin unspecified.",
  },
  LIVER: {
    caption: "Liver",
    category: "Healthcare / Body",
    aliases: ["liver", "जिगर", "लिवर", "jigar"],
    reference: "https://www.youtube.com/watch?v=ExfVE2XfMis",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Liver”, selected performance. Regional origin unspecified.",
  },
  LUNG: {
    caption: "Lung",
    category: "Healthcare / Body",
    aliases: ["lung", "lungs", "फेफड़ा", "फेफड़े", "फेफड़ों", "phephde", "fefde"],
    reference: "https://www.youtube.com/watch?v=-E4GWSv9Wt0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Lung”, selected performance. Regional origin unspecified.",
  },
  BRAIN: {
    caption: "Brain",
    category: "Healthcare / Body",
    aliases: ["brain", "दिमाग", "मस्तिष्क", "dimag", "dimaag"],
    reference: "https://www.youtube.com/watch?v=G7LqVtoayeo",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Brain”, selected performance. Regional origin unspecified.",
  },
  DIABETES: {
    caption: "Diabetes",
    category: "Healthcare / Conditions",
    aliases: ["diabetes", "diabetic", "मधुमेह", "डायबिटीज", "madhumeh"],
    reference: "https://www.youtube.com/watch?v=hfmljrmlZ6k",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Diabetes (sign 1)”, selected performance. Regional origin unspecified.",
  },
  ASTHMA: {
    caption: "Asthma",
    category: "Healthcare / Conditions",
    aliases: ["asthma", "दमा", "अस्थमा", "dama"],
    reference: "https://www.youtube.com/watch?v=wKzWwmm8bgE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Asthma”, selected performance. Regional origin unspecified.",
  },
  CANCER: {
    caption: "Cancer",
    category: "Healthcare / Conditions",
    aliases: ["cancer", "कैंसर"],
    reference: "https://www.youtube.com/watch?v=FhLhoQ5l9iY",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Cancer”, selected performance. Regional origin unspecified.",
  },
  INFECTION: {
    caption: "Infection",
    category: "Healthcare / Conditions",
    aliases: ["infection", "संक्रमण", "sankraman"],
    reference: "https://www.youtube.com/watch?v=50Age2AKB6g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Infection”, selected performance. Regional origin unspecified.",
  },
  WOUND: {
    caption: "Wound",
    category: "Healthcare / Conditions",
    aliases: ["wound", "घाव", "ghaav", "ghav"],
    reference: "https://www.youtube.com/watch?v=bZtx6IdpY40",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Wound”, selected performance. Regional origin unspecified.",
  },
  BURN: {
    caption: "Burn",
    category: "Healthcare / Conditions",
    aliases: [
      "burn",
      "burns",
      "burned",
      "burnt",
      "जलना",
      "जला",
      "jalna",
      "jala",
    ],
    reference: "https://www.youtube.com/watch?v=KoMeOserJ2M",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Burn”, selected performance. Regional origin unspecified.",
  },
  PREGNANCY: {
    caption: "Pregnancy",
    category: "Healthcare / Conditions",
    aliases: [
      "pregnancy",
      "pregnant",
      "गर्भावस्था",
      "गर्भवती",
      "garbhavati",
      "garbhwati",
    ],
    reference: "https://www.youtube.com/watch?v=DHn3yAr0DqI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Pregnancy”, selected performance. Regional origin unspecified.",
  },
  MENSTRUATION: {
    caption: "Menstruation",
    category: "Healthcare / Conditions",
    aliases: [
      "menstruation",
      "menstrual cycle",
      "menses",
      "periods",
      "माहवारी",
      "मासिक धर्म",
      "mahwari",
      "mahavari",
    ],
    reference: "https://www.youtube.com/watch?v=4ILXbXTUUp4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Menstruation, menses, menstrual cycle, periods”, selected performance. Regional origin unspecified.",
  },
  DENGUE: {
    caption: "Dengue",
    category: "Healthcare / Conditions",
    aliases: ["dengue", "डेंगू"],
    reference: "https://www.youtube.com/watch?v=oH5IJ53C4Nk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Dengue”, selected performance. Regional origin unspecified.",
  },
  TUBERCULOSIS: {
    caption: "Tuberculosis",
    category: "Healthcare / Conditions",
    aliases: ["tuberculosis", "tb", "टीबी", "तपेदिक", "tapedik"],
    reference: "https://www.youtube.com/watch?v=mt-YaWX0jVs",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Tuberculosis”, selected performance. Regional origin unspecified.",
  },
  JAUNDICE: {
    caption: "Jaundice",
    category: "Healthcare / Conditions",
    aliases: ["jaundice", "पीलिया", "peeliya", "piliya"],
    reference: "https://www.youtube.com/watch?v=SJxqZH9B3zw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Jaundice”, selected performance. Regional origin unspecified.",
  },
  FLU: {
    caption: "Influenza / flu",
    category: "Healthcare / Conditions",
    aliases: ["influenza", "flu", "फ्लू"],
    reference: "https://www.youtube.com/watch?v=_P4bfLS4TnU",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Influenza flu”, selected performance. Regional origin unspecified.",
  },
  "CHRONIC-ILLNESS": {
    caption: "Chronic illness",
    category: "Healthcare / Conditions",
    aliases: [
      "chronic illness",
      "long term illness",
      "पुरानी बीमारी",
      "purani bimari",
    ],
    reference: "https://www.youtube.com/watch?v=uHMNUWk8UAM",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Chronic illness”, selected performance. Regional origin unspecified.",
  },
  INJECTION: {
    caption: "Injection",
    category: "Healthcare / Medicines",
    aliases: ["injection", "इंजेक्शन"],
    reference: "https://www.youtube.com/watch?v=kVdAvzdWoO8",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Injection”, selected performance. Regional origin unspecified.",
  },
  TABLET: {
    caption: "Medicine tablet",
    category: "Healthcare / Medicines",
    aliases: [
      "tablet",
      "tablets",
      "pill",
      "pills",
      "गोली",
      "गोलियाँ",
      "goli",
      "goliyan",
    ],
    reference: "https://www.youtube.com/watch?v=kJc7lHoG_kk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Tablet”, selected performance. Regional origin unspecified.",
  },
  SYRUP: {
    caption: "Medicine syrup",
    category: "Healthcare / Medicines",
    aliases: ["syrup", "सिरप"],
    reference: "https://www.youtube.com/watch?v=Kb7-MXZSVX0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Syrup”, selected performance. Regional origin unspecified.",
  },
  BANDAGE: {
    caption: "Bandage",
    category: "Healthcare / Medicines",
    aliases: ["bandage", "bandages", "पट्टी", "patti"],
    reference: "https://www.youtube.com/watch?v=VVWDCpJzgWw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Bandage”, selected performance. Regional origin unspecified.",
  },
  DRESSING: {
    caption: "Wound dressing",
    category: "Healthcare / Medicines",
    aliases: ["wound dressing", "dressing", "ड्रेसिंग"],
    reference: "https://www.youtube.com/watch?v=_r_z0G_jOmc",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Dressing”, selected performance. Regional origin unspecified.",
  },
  ANTISEPTIC: {
    caption: "Antiseptic",
    category: "Healthcare / Medicines",
    aliases: ["antiseptic", "एंटीसेप्टिक"],
    reference: "https://www.youtube.com/watch?v=nZeBIGxgMGs",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Antiseptic”, selected performance. Regional origin unspecified.",
  },
  VACCINE: {
    caption: "Vaccine",
    category: "Healthcare / Medicines",
    aliases: ["vaccine", "vaccines", "टीका", "tika", "teeka"],
    reference: "https://www.youtube.com/watch?v=hwZ8qJXN0bs",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Vaccine”, selected performance. Regional origin unspecified.",
  },
  VACCINATION: {
    caption: "Vaccination",
    category: "Healthcare / Medicines",
    aliases: ["vaccination", "टीकाकरण", "tikakaran"],
    reference: "https://www.youtube.com/watch?v=av2EdOGH_JA",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Vaccination”, selected performance. Regional origin unspecified.",
  },
  THERMOMETER: {
    caption: "Thermometer",
    category: "Healthcare / Examination",
    aliases: ["thermometer", "थर्मामीटर"],
    reference: "https://www.youtube.com/watch?v=uuzch67c-xE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Thermometer (sign 1)”, selected performance. Regional origin unspecified.",
  },
  TEMPERATURE: {
    caption: "Temperature",
    category: "Healthcare / Examination",
    aliases: ["temperature", "तापमान", "taapmaan", "tapman"],
    reference: "https://www.youtube.com/watch?v=TJeHXGVDCms",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Temperature”, selected performance. Regional origin unspecified.",
  },
  "BLOOD-PRESSURE": {
    caption: "Blood pressure",
    category: "Healthcare / Examination",
    aliases: ["blood pressure", "bp", "ब्लड प्रेशर", "रक्तचाप", "raktchap"],
    reference: "https://www.youtube.com/watch?v=Gulb5Hhq5Qg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Blood pressure”, selected performance. Regional origin unspecified.",
  },
  MASK: {
    caption: "Mask",
    category: "Healthcare / Care",
    aliases: ["mask", "masks", "मास्क"],
    reference: "https://www.youtube.com/watch?v=EOuHmH463jw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Mask”, selected performance. Regional origin unspecified.",
  },
  STETHOSCOPE: {
    caption: "Stethoscope",
    category: "Healthcare / Examination",
    aliases: ["stethoscope", "स्टेथोस्कोप"],
    reference: "https://www.youtube.com/watch?v=W2QntLcj2K0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Stethoscope”, selected performance. Regional origin unspecified.",
  },
  SAMPLE: {
    caption: "Sample",
    category: "Healthcare / Examination",
    aliases: ["sample", "samples", "नमूना", "नमूने", "namuna", "namoona"],
    reference: "https://www.youtube.com/watch?v=v_Tlxkgwzug",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Sample”, selected performance. Regional origin unspecified.",
  },
  PULSE: {
    caption: "Pulse",
    category: "Healthcare / Examination",
    aliases: ["pulse", "नाड़ी", "नब्ज", "nadi", "nabz"],
    reference: "https://www.youtube.com/watch?v=l_ua5q91-gw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Pulse”, selected performance. Regional origin unspecified.",
  },
  "X-RAY": {
    caption: "X-ray",
    category: "Healthcare / Examination",
    aliases: ["x ray", "x-ray", "xray", "एक्स रे", "एक्स-रे"],
    reference: "https://www.youtube.com/watch?v=MIal50cVwM0",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “X-ray”, selected performance. Regional origin unspecified.",
  },
  "WASH-HANDS": {
    caption: "Wash hands",
    category: "Healthcare / Care",
    aliases: [
      "wash hands",
      "wash your hands",
      "hand washing",
      "हाथ धोएं",
      "हाथ धोइए",
      "haath dhoiye",
      "hath dhona",
    ],
    reference: "https://www.youtube.com/watch?v=Ygj0IRouWKg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Wash (hands)”, selected performance. Regional origin unspecified.",
  },
  SOAP: {
    caption: "Soap",
    category: "Healthcare / Care",
    aliases: ["soap", "साबुन", "sabun", "saboon"],
    reference: "https://www.youtube.com/watch?v=hurQiZ-f8WI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Soap”, selected performance. Regional origin unspecified.",
  },
  REST: {
    caption: "Rest",
    category: "Healthcare / Care",
    aliases: ["rest", "आराम", "aaram", "aram"],
    reference: "https://www.youtube.com/watch?v=toUWm42fWKk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Rest”, selected performance. Regional origin unspecified.",
  },
  EXERCISE: {
    caption: "Exercise",
    category: "Healthcare / Care",
    aliases: ["exercise", "exercises", "व्यायाम", "कसरत", "vyayam", "kasrat"],
    reference: "https://www.youtube.com/watch?v=Mqa0sDOMArQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Exercise”, selected performance. Regional origin unspecified.",
  },
  "SWALLOW-FOOD": {
    caption: "Swallow food",
    category: "Healthcare / Care",
    aliases: [
      "swallow",
      "swallow food",
      "निगलना",
      "निगलिए",
      "nigalna",
      "nigaliye",
    ],
    reference: "https://www.youtube.com/watch?v=30OIyeGhcQM",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Swallow (food)”, selected performance. Regional origin unspecified.",
  },
  "SWALLOW-LIQUID": {
    caption: "Swallow liquid",
    category: "Healthcare / Care",
    aliases: ["swallow liquid", "swallow liquids", "तरल निगलना"],
    reference: "https://www.youtube.com/watch?v=xEp-ufgrq-g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Swallow (liquids)”, selected performance. Regional origin unspecified.",
  },
  CHEW: {
    caption: "Chew",
    category: "Healthcare / Care",
    aliases: ["chew", "chewing", "चबाना", "चबाइए", "chabana", "chabaiye"],
    reference: "https://www.youtube.com/watch?v=ogf_2vM171U",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Chew”, selected performance. Regional origin unspecified.",
  },
  CONTINUE: {
    caption: "Continue",
    category: "Healthcare / Care",
    aliases: ["continue", "जारी रखें", "jaari rakhein", "jari rakho"],
    reference: "https://www.youtube.com/watch?v=tnQmQCzJKfI",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Continue, carry on”, selected performance. Regional origin unspecified.",
  },
  DANGER: {
    caption: "Danger",
    category: "Healthcare / Emergency",
    aliases: ["danger", "dangerous", "खतरा", "khatra"],
    reference: "https://www.youtube.com/watch?v=YFrtVUeFoe4",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Danger, hazard, peril”, selected performance. Regional origin unspecified.",
  },
  GLOVES: {
    caption: "Gloves",
    category: "Healthcare / Care",
    aliases: ["gloves", "दस्ताने", "dastane"],
    reference: "https://www.youtube.com/watch?v=E4hL5jUFwCk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Gloves (sign 1)”, selected performance. Regional origin unspecified.",
  },
  WEAR: {
    caption: "Wear",
    category: "Healthcare / Care",
    aliases: ["wear", "पहनना", "पहनिए", "pehenna", "pahniye"],
    reference: "https://www.youtube.com/watch?v=qoU45G2WmsE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Wear”, selected performance. Regional origin unspecified.",
  },
  CHECK: {
    caption: "Check / examine",
    category: "Healthcare / Examination",
    aliases: [
      "check",
      "examine",
      "checkup",
      "check up",
      "check-up",
      "जांच",
      "जाँच",
      "jaanch",
      "janch",
    ],
    reference: "https://www.youtube.com/watch?v=eOo4wgUNWXg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Check, look at, scrutinize”, selected performance. Regional origin unspecified.",
  },
  CONSENT: {
    caption: "Consent / agree",
    category: "Healthcare / Hospital visit",
    aliases: ["consent", "agree", "agreement", "सहमति", "sahmati"],
    reference: "https://www.youtube.com/watch?v=QtR5-M2w3RQ",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Agree, concur, consent”, selected performance. Regional origin unspecified.",
  },
  CHANGE: {
    caption: "Change",
    category: "Healthcare / Care",
    aliases: ["change", "बदलना", "बदलिए", "badalna", "badaliye"],
    reference: "https://www.youtube.com/watch?v=NGfUhD-kG1M",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Change”, selected performance. Regional origin unspecified.",
  },
  RETURN: {
    caption: "Return",
    category: "Healthcare / Care",
    aliases: ["return", "वापस", "वापिस", "wapas", "vaapas"],
    reference: "https://www.youtube.com/watch?v=eqziG6VXoEg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Return”, selected performance. Regional origin unspecified.",
  },
  DAILY: {
    caption: "Daily",
    category: "Healthcare / Care",
    aliases: [
      "daily",
      "everyday",
      "every day",
      "रोज",
      "रोज़",
      "प्रतिदिन",
      "roz",
      "roj",
      "pratidin",
    ],
    reference: "https://www.youtube.com/watch?v=4onhprzwUMw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Daily, everyday”, selected performance. Regional origin unspecified.",
  },
  ADDRESS: {
    caption: "Address",
    category: "Healthcare / Hospital visit",
    aliases: ["address", "पता", "pata"],
    reference: "https://www.youtube.com/watch?v=fFrKd1qI9ZM",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Address (sign 1)”, selected performance. Regional origin unspecified.",
  },
  DATE: {
    caption: "Date (calendar)",
    category: "Healthcare / Hospital visit",
    aliases: ["date", "तारीख", "तारीख़", "tarikh", "tareekh"],
    reference: "https://www.youtube.com/watch?v=sSvBHFI6AOk",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Date (when)”, selected performance. Regional origin unspecified.",
  },
  SIGNATURE: {
    caption: "Signature",
    category: "Healthcare / Hospital visit",
    aliases: [
      "signature",
      "sign here",
      "हस्ताक्षर",
      "दस्तखत",
      "hastakshar",
      "dastkhat",
    ],
    reference: "https://www.youtube.com/watch?v=1NqEYBhtmZE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Signature, sign”, selected performance. Regional origin unspecified.",
  },
  HEALTH: {
    caption: "Health",
    category: "Healthcare / Care",
    aliases: ["health", "सेहत", "स्वास्थ्य", "sehat", "swasthya"],
    reference: "https://www.youtube.com/watch?v=L4hUGjBoHhM",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Health”, selected performance. Regional origin unspecified.",
  },
  DIET: {
    caption: "Diet",
    category: "Healthcare / Care",
    aliases: ["diet", "आहार", "aahar", "ahar"],
    reference: "https://www.youtube.com/watch?v=aF7X0ClwZVg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Diet (sign 1)”, selected performance. Regional origin unspecified.",
  },
  HYGIENE: {
    caption: "Hygiene",
    category: "Healthcare / Care",
    aliases: ["hygiene", "स्वच्छता", "swachhta"],
    reference: "https://www.youtube.com/watch?v=1T-rlcPbebo",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Hygiene sign 1”, selected performance. Regional origin unspecified.",
  },
  WHEELCHAIR: {
    caption: "Wheelchair",
    category: "Healthcare / Hospital visit",
    aliases: ["wheelchair", "wheel chair", "व्हीलचेयर"],
    reference: "https://www.youtube.com/watch?v=xzdhAz1xO1g",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Wheel chair”, selected performance. Regional origin unspecified.",
  },
  STRETCHER: {
    caption: "Stretcher",
    category: "Healthcare / Emergency",
    aliases: ["stretcher", "स्ट्रेचर"],
    reference: "https://www.youtube.com/watch?v=SSPeZdeWDg0",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Stretcher”, selected performance. Regional origin unspecified.",
  },
  "FIRST-AID": {
    caption: "First aid",
    category: "Healthcare / Emergency",
    aliases: ["first aid", "प्राथमिक उपचार", "prathmik upchar"],
    reference: "https://www.youtube.com/watch?v=U3il9YoBvyw",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “First aid”, selected performance. Regional origin unspecified.",
  },
  AFRAID: {
    caption: "Afraid",
    category: "Healthcare / Feelings",
    aliases: ["afraid", "scared", "डर", "डरा", "dar", "dara"],
    reference: "https://www.youtube.com/watch?v=1wTikbR4vsE",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Afraid, scared”, selected performance. Regional origin unspecified.",
  },
  ANXIOUS: {
    caption: "Anxious",
    category: "Healthcare / Feelings",
    aliases: ["anxious", "anxiety", "घबराहट", "चिंता", "ghabrahat", "chinta"],
    reference: "https://www.youtube.com/watch?v=VBM4ss11k-k",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Anxious”, selected performance. Regional origin unspecified.",
  },
  IMPROVE: {
    caption: "Improve",
    category: "Healthcare / Care",
    aliases: ["improve", "improving", "सुधार", "sudhar"],
    reference: "https://www.youtube.com/watch?v=QgYKWHx9Pis",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Improve”, selected performance. Regional origin unspecified.",
  },
  WEIGHT: {
    caption: "Body weight",
    category: "Healthcare / Examination",
    aliases: ["weight", "वजन", "वज़न", "vajan", "wajan"],
    reference: "https://www.youtube.com/watch?v=yILMZMP70c0",
    publisher: "RKMVERI",
    variant:
      "RKMVERI “Weight”, selected performance. Regional origin unspecified.",
  },
  HEIGHT: {
    caption: "Height",
    category: "Healthcare / Examination",
    aliases: ["height", "ऊंचाई", "ऊँचाई", "lambai", "लंबाई"],
    reference: "https://www.youtube.com/watch?v=M2-VL8wZK6M",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Height sign 1”, selected performance. Regional origin unspecified.",
  },
  "BED-REST": {
    caption: "Bed rest",
    category: "Healthcare / Care",
    aliases: ["bed rest", "बिस्तर पर आराम", "bistar par aaram"],
    reference: "https://www.youtube.com/watch?v=rw8hYbppJmg",
    publisher: "ISLRTC",
    variant:
      "ISLRTC “Bed rest”, selected performance. Regional origin unspecified.",
  },
};
