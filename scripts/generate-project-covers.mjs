import fs from "node:fs";
import path from "node:path";

const projectDir = path.join(process.cwd(), "public/images/projects");
fs.mkdirSync(projectDir, { recursive: true });

const covers = [
  {
    file: "cctv-forensic.svg",
    tag: "AI / COMPUTER VISION",
    title: "CCTV Forensic Search",
    subtitle: "YOLOv8n + FastAPI + natural-language query",
    accent: "#0ea5e9",
    accent2: "#2dd4bf",
    motif: `<rect x="528" y="108" width="212" height="146" rx="14" fill="rgba(14,165,233,0.12)" stroke="#38bdf8" stroke-width="2"/>
            <rect x="564" y="142" width="68" height="84" rx="6" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-dasharray="6 4"/>
            <circle cx="678" cy="176" r="24" fill="rgba(45,212,191,0.2)" stroke="#2dd4bf" stroke-width="2"/>
            <rect x="546" y="274" width="176" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
            <rect x="546" y="274" width="112" height="8" rx="4" fill="#38bdf8"/>`,
  },
  {
    file: "hermes-ocr.svg",
    tag: "AI / DUAL-OCR",
    title: "Hermes OCR",
    subtitle: "EasyOCR + TrOCR human-in-the-loop review",
    accent: "#a855f7",
    accent2: "#38bdf8",
    motif: `<rect x="548" y="96" width="168" height="214" rx="16" fill="rgba(168,85,247,0.14)" stroke="#c084fc" stroke-width="2"/>
            <rect x="572" y="128" width="120" height="18" rx="5" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="1.5"/>
            <rect x="572" y="162" width="120" height="18" rx="5" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="1.5"/>
            <rect x="572" y="196" width="120" height="18" rx="5" fill="rgba(244,63,94,0.25)" stroke="#fb7185" stroke-width="1.5"/>
            <rect x="572" y="230" width="120" height="18" rx="5" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="1.5"/>`,
  },
  {
    file: "agripredict.svg",
    tag: "ML / AGRICULTURE",
    title: "AgriPredict",
    subtitle: "Crop yield ML & bilingual advisory suite",
    accent: "#22c55e",
    accent2: "#14b8a6",
    motif: `<path d="M555 245 C585 160, 645 110, 720 112 C715 190, 660 250, 555 245 Z" fill="rgba(34,197,94,0.2)" stroke="#4ade80" stroke-width="2.5"/>
            <path d="M560 245 Q640 190 715 118" fill="none" stroke="#86efac" stroke-width="2"/>
            <rect x="546" y="268" width="32" height="38" rx="6" fill="rgba(45,212,191,0.35)"/>
            <rect x="592" y="252" width="32" height="54" rx="6" fill="rgba(34,197,94,0.45)"/>
            <rect x="638" y="230" width="32" height="76" rx="6" fill="#22c55e"/>`,
  },
  {
    file: "aervis-sih.svg",
    tag: "SIH 2026 / REGTECH",
    title: "AERVIS",
    subtitle: "AICTE APAAR verification & risk scoring",
    accent: "#6366f1",
    accent2: "#2dd4bf",
    motif: `<polygon points="635,96 718,144 718,240 635,288 552,240 552,144" fill="rgba(99,102,241,0.16)" stroke="#818cf8" stroke-width="2.5"/>
            <circle cx="635" cy="192" r="38" fill="rgba(45,212,191,0.18)" stroke="#2dd4bf" stroke-width="2.5"/>
            <path d="M618 192 L630 204 L654 178" fill="none" stroke="#2dd4bf" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    file: "campuspilot.svg",
    tag: "AI / EDTECH",
    title: "CampusPilot",
    subtitle: "Adaptive study planner & spaced repetition",
    accent: "#38bdf8",
    accent2: "#818cf8",
    motif: `<rect x="536" y="108" width="198" height="172" rx="18" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/>
            <rect x="560" y="142" width="150" height="14" rx="7" fill="rgba(255,255,255,0.2)"/>
            <rect x="560" y="142" width="110" height="14" rx="7" fill="#38bdf8"/>
            <rect x="560" y="176" width="150" height="14" rx="7" fill="rgba(255,255,255,0.2)"/>
            <rect x="560" y="176" width="84" height="14" rx="7" fill="#2dd4bf"/>
            <rect x="560" y="210" width="150" height="14" rx="7" fill="rgba(255,255,255,0.2)"/>
            <rect x="560" y="210" width="132" height="14" rx="7" fill="#818cf8"/>`,
  },
  {
    file: "aegis-banking.svg",
    tag: "FINTECH / VOICE AI",
    title: "Aegis Banking AI",
    subtitle: "Vernacular voice-assisted banking shield",
    accent: "#14b8a6",
    accent2: "#f59e0b",
    motif: `<path d="M635 88 L712 120 V192 C712 246 676 282 635 300 C594 282 558 246 558 192 V120 Z" fill="rgba(20,184,166,0.16)" stroke="#2dd4bf" stroke-width="2.5"/>
            <rect x="617" y="148" width="36" height="62" rx="18" fill="rgba(245,158,11,0.25)" stroke="#fbbf24" stroke-width="2.5"/>
            <path d="M598 188 A37 37 0 0 0 672 188" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-linecap="round"/>`,
  },
  {
    file: "quickbite.svg",
    tag: "FULL STACK / MERN",
    title: "QuickBite",
    subtitle: "Online food ordering with live tracking",
    accent: "#f97316",
    accent2: "#facc15",
    motif: `<circle cx="635" cy="196" r="76" fill="rgba(249,115,22,0.16)" stroke="#fb923c" stroke-width="2.5"/>
            <circle cx="635" cy="196" r="52" fill="rgba(250,204,21,0.16)" stroke="#facc15" stroke-width="2" stroke-dasharray="8 6"/>
            <circle cx="635" cy="196" r="18" fill="#fb923c"/>`,
  },
  {
    file: "student-perf.svg",
    tag: "ML / STREAMLIT",
    title: "Student Performance",
    subtitle: "Random Forest grade prediction dashboard",
    accent: "#06b6d4",
    accent2: "#818cf8",
    motif: `<rect x="536" y="112" width="198" height="172" rx="16" fill="rgba(6,182,212,0.12)" stroke="#22d3ee" stroke-width="2"/>
            <polyline points="558,248 594,206 632,222 670,162 710,144" fill="none" stroke="#22d3ee" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="594" cy="206" r="5" fill="#818cf8"/>
            <circle cx="670" cy="162" r="5" fill="#2dd4bf"/>
            <circle cx="710" cy="144" r="6" fill="#22d3ee"/>`,
  },
  {
    file: "quiz-master.svg",
    tag: "FULL STACK / SUPABASE",
    title: "Quiz Master Pro",
    subtitle: "Timed exams, analytics & Supabase Auth",
    accent: "#8b5cf6",
    accent2: "#2dd4bf",
    motif: `<rect x="546" y="108" width="178" height="176" rx="18" fill="rgba(139,92,246,0.16)" stroke="#a78bfa" stroke-width="2.5"/>
            <circle cx="586" cy="158" r="14" fill="rgba(45,212,191,0.3)" stroke="#2dd4bf" stroke-width="2"/>
            <rect x="614" y="152" width="84" height="12" rx="6" fill="rgba(255,255,255,0.45)"/>
            <circle cx="586" cy="202" r="14" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
            <rect x="614" y="196" width="72" height="12" rx="6" fill="rgba(255,255,255,0.28)"/>
            <circle cx="586" cy="246" r="14" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
            <rect x="614" y="240" width="60" height="12" rx="6" fill="rgba(255,255,255,0.28)"/>`,
  },
];

for (const c of covers) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-label="${c.title}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#090d16"/>
      <stop offset="60%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#111827"/>
    </linearGradient>
    <radialGradient id="g1" cx="78%" cy="42%" r="48%">
      <stop offset="0%" stop-color="${c.accent}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${c.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="18%" cy="85%" r="55%">
      <stop offset="0%" stop-color="${c.accent2}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${c.accent2}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="p" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="800" height="450" fill="url(#bg)"/>
  <rect width="800" height="450" fill="url(#p)"/>
  <rect width="800" height="450" fill="url(#g1)"/>
  <rect width="800" height="450" fill="url(#g2)"/>
  <g>${c.motif}</g>
  <rect x="48" y="132" width="186" height="30" rx="15" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)"/>
  <text x="64" y="152" font-family="ui-monospace,SFMono-Regular,monospace" font-size="11.5" font-weight="600" fill="${c.accent}" letter-spacing="0.08em">${c.tag}</text>
  <text x="48" y="218" font-family="system-ui,-apple-system,sans-serif" font-size="38" font-weight="700" fill="#f8fafc" letter-spacing="-1">${c.title}</text>
  <text x="48" y="256" font-family="system-ui,-apple-system,sans-serif" font-size="17.5" fill="#cbd5e1">${c.subtitle}</text>
  <rect x="48" y="346" width="180" height="2" fill="rgba(255,255,255,0.14)"/>
  <text x="48" y="382" font-family="ui-monospace,SFMono-Regular,monospace" font-size="12" fill="rgba(148,163,184,0.85)">TEJASWINI RAKHUNDE · GITHUB</text>
</svg>`;
  fs.writeFileSync(path.join(projectDir, c.file), svg, "utf8");
}

console.log(`Generated ${covers.length} new featured project covers.`);
