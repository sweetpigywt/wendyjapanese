// Static, publicly-published information about Hana Nihongo's Japanese classroom.
// Kept here (rather than imported from the React i18n module) so the MCP function
// bundle stays free of UI dependencies.

export const COURSES = [
  {
    title: "1. Gojūon Foundations & Pronunciation Bootcamp",
    spec: "10 lessons / 2 hours each / 20 hours total",
    summary:
      "Not just reading kana — the focus is pronunciation correction and vocabulary retention.",
    highlights: [
      "Japanese writing systems (hiragana, katakana, kanji) and romaji",
      "Vowel mouth/tongue positions, seion rows か・さ・た・な・は・ま・や・ら・わ",
      "Special sounds ち・つ・ふ, ら-row tapping, katakana handwriting",
      "Scenario vocabulary built into every lesson",
    ],
  },
  {
    title: "2. Keigo Bootcamp — Master Workplace Politeness",
    summary: "The core idea: read the situation and shift perspective.",
    highlights: [
      "Sonkeigo / kenjōgo / teineigo distinctions",
      "Common over-politeness mistakes",
      "Practice with superiors, clients and strangers",
    ],
  },
  {
    title: "3. Business Japanese — All-Scenario Toolkit",
    highlights: [
      "Phone: answering, confirming intent, transferring; making calls and leaving messages",
      "Reception: greetings, guiding guests, seating order (kamiza/shimoza), business cards",
      "Business email: subject lines, openings, closings; payment chasers, apologies, invitations",
    ],
  },
  {
    title: "4. Beginner Speaking — Survive Daily Life",
    summary: "Template-based sentence patterns for fast speaking.",
    highlights: [
      "First meetings, shopping, restaurants, directions and transport, emergencies",
    ],
  },
  {
    title: "5. JLPT Prep (N1 / N2 / N3)",
    highlights: [
      "Vocabulary & grammar: high-frequency points, similar-grammar contrast (ことだ / ものだ / わけだ)",
      "Reading: long-sentence breakdown, fast keyword location",
      "Listening: signal words, question-type drills",
      "Full-length mock tests with weakness analysis",
    ],
  },
];

export const PRICING = {
  currencyNote:
    "Prices are listed in USD. Local currency display may vary with exchange rates — USD prices are authoritative.",
  groups: [
    {
      heading: "Free Trial",
      description:
        "New students can book a 25-minute trial to experience the teaching style.",
      items: [{ label: "25-minute trial lesson", price: "Free" }],
    },
    {
      heading: "One-on-One Private Lessons",
      description: "Two-hour lessons include a 10-minute mid-lesson break.",
      items: [
        { label: "1-hour single lesson", price: "USD 40" },
        { label: "2-hour single lesson", price: "USD 70" },
      ],
    },
    {
      heading: "Beginner Small-Group Class",
      description: "Minimum 3 students to open the class.",
      items: [
        { label: "2-hour group lesson (3 students)", price: "USD 80 total" },
      ],
    },
    {
      heading: "Long-Term Package",
      items: [{ label: "10-lesson package (2 hours each)", price: "USD 630" }],
    },
  ],
};

export const PAYMENT_METHODS = [
  { method: "PayPal", detail: "Contact wenty_y@hotmail.com for the PayPal address / QR." },
  { method: "PayPay", detail: "https://qr.paypay.ne.jp/p2p01_dcjYoYxmsgG8Oc23" },
  { method: "WeChat Pay", detail: "QR code shown on the /payments page." },
  { method: "Alipay", detail: "QR code shown on the /payments page." },
  { method: "Wise", detail: "QR code shown on the /payments page." },
];

export const BOOKING_LINKS = [
  {
    language: "ja",
    label: "日本語予約フォーム",
    urls: ["https://docs.google.com/forms/d/e/1FAIpQLSc5IujUCfQIRw0PMdu7811-0KzBaEj-9jLWgjbAXCP92Sj8Kg/viewform"],
  },
  {
    language: "zh",
    label: "中文预约表单",
    urls: ["https://docs.google.com/forms/d/e/1FAIpQLSd0uJdU_g1v2CnGKpSnMlw93skiiaj5c3YPaNu1zEBKH00tgw/viewform"],
  },
  {
    language: "en",
    label: "English booking form",
    urls: ["https://docs.google.com/forms/d/e/1FAIpQLSdZqi3_xe5k0X6OSDg3KUjWXt80sGzrZUJucsyxoabDpdqkXA/viewform"],
  },
  {
    language: "fr",
    label: "Formulaire de réservation (français)",
    urls: [
      "https://docs.google.com/forms/d/e/1FAIpQLSdc3McGUV-bGqxsyOiRTZeR8cAnSwXt35yUXIJ0STafe8wCwQ/viewform",
      "https://forms.gle/aD5HfDjbwrrqVgkY7 (heure d'été)",
      "https://forms.gle/HnwJWzQBLfTYFiQd7 (heure d'hiver)",
    ],
  },
];

export const AVAILABILITY =
  "Tue / Wed / Fri 17:30–23:00 JST, Sat 15:00–23:00 JST, Sun 08:00–23:00 JST.";

export const CONTACT = {
  email: "wenty_y@hotmail.com",
  line: "https://line.me/ti/p/QQ17Cz-yW_",
  wechat: "QR code on the site contact section",
  whatsapp: "QR code on the site contact section",
  teacher: "Hana — based in Fukuoka, Japan. Teaches in Chinese, Japanese and English.",
};
