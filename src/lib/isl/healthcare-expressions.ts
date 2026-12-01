// Proposed compositions of existing signs, NOT additional dictionary signs.
// Components retain their own sources and review decisions. These constructions
// remain experimental. The owner reported verification of the healthcare batch
// on 2026-12-01; this does not establish professional or clinical validation.
export const healthcareExpressions = [
  {
    caption: "Patient",
    signs: ["SICK", "PERSON"],
    aliases: [
      "patient",
      "patients",
      "मरीज",
      "मरीज़",
      "रोगी",
      "mareez",
      "mariz",
      "rogi",
    ],
  },
  {
    caption: "Blood test",
    signs: ["BLOOD", "CHECK"],
    aliases: [
      "blood test",
      "blood tests",
      "खून की जांच",
      "खून की जाँच",
      "रक्त जांच",
      "khoon ki jaanch",
      "blood ki janch",
    ],
  },
  {
    caption: "Urine test",
    signs: ["URINE", "CHECK"],
    aliases: [
      "urine test",
      "urine tests",
      "पेशाब की जांच",
      "पेशाब की जाँच",
      "peshab ki jaanch",
    ],
  },
  {
    caption: "Pregnancy test",
    signs: ["PREGNANCY", "CHECK"],
    aliases: ["pregnancy test", "गर्भावस्था की जांच", "pregnancy ki janch"],
  },
  {
    caption: "Blood sample",
    signs: ["BLOOD", "SAMPLE"],
    aliases: ["blood sample", "blood samples", "खून का नमूना", "khoon ka namuna"],
  },
  {
    caption: "Urine sample",
    signs: ["URINE", "SAMPLE"],
    aliases: ["urine sample", "पेशाब का नमूना", "peshab ka namuna"],
  },
  {
    caption: "Blood sugar",
    signs: ["BLOOD", "SUGAR"],
    aliases: ["blood sugar", "ब्लड शुगर", "खून में शुगर", "khoon mein sugar"],
  },
  {
    caption: "Dental check",
    signs: ["TOOTH", "CHECK"],
    aliases: [
      "dental check",
      "dental checkup",
      "दांतों की जांच",
      "दांतों की जाँच",
      "danton ki janch",
    ],
  },
  {
    caption: "Eye check",
    signs: ["EYE", "CHECK"],
    aliases: [
      "eye test",
      "eye check",
      "आंखों की जांच",
      "आँखों की जाँच",
      "aankhon ki jaanch",
    ],
  },
  {
    caption: "Hearing check",
    signs: ["EAR", "CHECK"],
    aliases: ["hearing test", "ear check", "कान की जांच", "kaan ki janch"],
  },
  {
    caption: "Chest pain",
    signs: ["CHEST", "PAIN"],
    aliases: [
      "chest pain",
      "छाती में दर्द",
      "सीने में दर्द",
      "seene mein dard",
      "chhati mein dard",
    ],
  },
  {
    caption: "Sore throat",
    signs: ["THROAT", "PAIN"],
    aliases: ["sore throat", "throat pain", "गले में दर्द", "gale mein dard"],
  },
  {
    caption: "Earache",
    signs: ["EAR", "PAIN"],
    aliases: ["earache", "ear pain", "कान में दर्द", "kaan mein dard"],
  },
  {
    caption: "Toothache",
    signs: ["TOOTH", "PAIN"],
    aliases: [
      "toothache",
      "tooth pain",
      "दांत में दर्द",
      "दाँत में दर्द",
      "daant mein dard",
    ],
  },
  {
    caption: "Stomachache",
    signs: ["STOMACH", "PAIN"],
    aliases: [
      "stomachache",
      "stomach ache",
      "stomach pain",
      "पेट में दर्द",
      "pet mein dard",
    ],
  },
  {
    caption: "Arm pain",
    signs: ["ARM", "PAIN"],
    aliases: ["arm pain", "बांह में दर्द", "baanh mein dard"],
  },
  {
    caption: "Emergency room",
    signs: ["EMERGENCY", "ROOM"],
    aliases: ["emergency room", "आपातकालीन कक्ष", "इमरजेंसी रूम"],
  },
  {
    caption: "Hospital room",
    signs: ["HOSPITAL", "ROOM"],
    aliases: ["hospital room", "अस्पताल का कमरा", "aspatal ka kamra"],
  },
  {
    caption: "Dental clinic",
    signs: ["TOOTH", "CLINIC"],
    aliases: ["dental clinic", "दांतों का क्लिनिक", "danton ka clinic"],
  },
  {
    caption: "Health insurance",
    signs: ["HEALTH", "INSURANCE"],
    aliases: [
      "health insurance",
      "medical insurance",
      "स्वास्थ्य बीमा",
      "swasthya bima",
    ],
  },
  {
    caption: "Doctor appointment",
    signs: ["DOCTOR", "APPOINTMENT"],
    aliases: [
      "doctor appointment",
      "doctor's appointment",
      "डॉक्टर की अपॉइंटमेंट",
      "doctor ki appointment",
    ],
  },
  {
    caption: "Follow-up check",
    signs: ["AGAIN", "CHECK"],
    aliases: [
      "follow up",
      "follow-up",
      "followup",
      "दोबारा जांच",
      "दोबारा जाँच",
      "dobara jaanch",
    ],
  },
  {
    caption: "Lab report",
    signs: ["LAB", "REPORT"],
    aliases: ["lab report", "laboratory report", "लैब रिपोर्ट"],
  },
  {
    caption: "After food",
    signs: ["FOOD", "AFTER"],
    aliases: [
      "after food",
      "after meals",
      "after eating",
      "खाने के बाद",
      "khane ke baad",
      "khaane ke baad",
    ],
  },
  {
    caption: "Before food",
    signs: ["FOOD", "BEFORE"],
    aliases: [
      "before food",
      "before meals",
      "before eating",
      "खाने से पहले",
      "khane se pehle",
      "khaane se pehle",
    ],
  },
  {
    caption: "Empty stomach",
    signs: ["EMPTY", "STOMACH"],
    aliases: ["empty stomach", "खाली पेट", "khali pet", "khaali pet"],
  },
  {
    caption: "Take medicine",
    signs: ["MEDICINE", "TAKE"],
    aliases: [
      "take medicine",
      "take your medicine",
      "दवा लीजिए",
      "दवाई लीजिए",
      "दवा लें",
      "dawa lijiye",
      "dawai lijiye",
    ],
  },
] satisfies { caption: string; signs: string[]; aliases: string[] }[];
