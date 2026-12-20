import fs from "node:fs";
import path from "node:path";

const profileDir = path.join(process.cwd(), "public/images/profile");
const projectDir = path.join(process.cwd(), "public/images/projects");
fs.mkdirSync(profileDir, { recursive: true });
fs.mkdirSync(projectDir, { recursive: true });

const avatarSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" role="img" aria-label="Tejaswini Rakhunde portrait placeholder">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#0f766e"/>
    </linearGradient>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    </pattern>
    <radialGradient id="glow" cx="72%" cy="22%" r="60%">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="480" height="480" rx="36" fill="url(#bg)"/>
  <rect width="480" height="480" rx="36" fill="url(#grid)"/>
  <rect width="480" height="480" rx="36" fill="url(#glow)"/>
  <circle cx="240" cy="200" r="88" fill="none" stroke="rgba(45,212,191,0.35)" stroke-width="1.5" stroke-dasharray="6 6"/>
  <circle cx="240" cy="200" r="70" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
  <text x="240" y="218" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="56" font-weight="700" fill="#f8fafc" letter-spacing="-2">TR</text>
  <rect x="112" y="326" width="256" height="42" rx="21" fill="rgba(15,23,42,0.58)" stroke="rgba(255,255,255,0.16)"/>
  <text x="240" y="352" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,monospace" font-size="13" fill="#99f6e4" letter-spacing="0.06em">PHOTO PLACEHOLDER</text>
  <text x="240" y="402" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="13" fill="rgba(226,232,240,0.7)">Drop portrait in public/images/profile/</text>
</svg>`;

fs.writeFileSync(path.join(profileDir, "avatar-placeholder.svg"), avatarSvg, "utf8");

const cards = [
  {
    file: "green-cover-loss.svg",
    tag: "AI / GEOSPATIAL",
    title: "Green Cover Loss",
    subtitle: "Vegetation change & hotspot monitoring",
    accent: "#10b981",
    accent2: "#06b6d4",
    motif: `<path d="M560 110 C600 80, 670 95, 690 150 C660 190, 595 215, 555 245 C540 195, 535 140, 560 110 Z" fill="rgba(16,185,129,0.2)" stroke="#34d399" stroke-width="2"/>
            <path d="M600 220 L650 150 L710 175 L735 110" fill="none" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="650" cy="150" r="6" fill="#22d3ee"/>
            <circle cx="710" cy="175" r="5" fill="#34d399"/>
            <rect x="520" y="255" width="210" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
            <rect x="520" y="255" width="138" height="8" rx="4" fill="#10b981"/>`,
  },
  {
    file: "artisan-connect.svg",
    tag: "FULL STACK",
    title: "ArtisanConnect",
    subtitle: "Digital marketplace for local crafts",
    accent: "#f59e0b",
    accent2: "#ec4899",
    motif: `<rect x="530" y="95" width="96" height="122" rx="14" fill="rgba(245,158,11,0.16)" stroke="#fbbf24" stroke-width="2"/>
            <rect x="642" y="122" width="96" height="122" rx="14" fill="rgba(236,72,153,0.14)" stroke="#f472b6" stroke-width="2"/>
            <circle cx="578" cy="142" r="22" fill="rgba(251,191,36,0.35)"/>
            <rect x="548" y="182" width="60" height="8" rx="4" fill="rgba(255,255,255,0.55)"/>
            <rect x="660" y="160" width="60" height="44" rx="8" fill="rgba(244,114,182,0.32)"/>
            <rect x="660" y="218" width="44" height="8" rx="4" fill="rgba(255,255,255,0.55)"/>`,
  },
  {
    file: "scam-shield.svg",
    tag: "SAFETY / AI",
    title: "ScamShield",
    subtitle: "Phishing URL & message risk analyzer",
    accent: "#0ea5e9",
    accent2: "#6366f1",
    motif: `<path d="M635 86 L712 118 V188 C712 240 676 280 635 298 C594 280 558 240 558 188 V118 Z" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" stroke-width="2.5"/>
            <path d="M604 188 L628 212 L670 162" fill="none" stroke="#a5b4fc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="635" cy="188" r="96" fill="none" stroke="rgba(99,102,241,0.22)" stroke-dasharray="5 8" stroke-width="1.5"/>`,
  },
  {
    file: "esp32-drone.svg",
    tag: "ROBOTICS / EMBEDDED",
    title: "ESP32 Drone",
    subtitle: "Wi-Fi quadcopter control prototype",
    accent: "#14b8a6",
    accent2: "#38bdf8",
    motif: `<line x1="560" y1="120" x2="710" y2="260" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <line x1="710" y1="120" x2="560" y2="260" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <circle cx="560" cy="120" r="30" fill="rgba(20,184,166,0.18)" stroke="#2dd4bf" stroke-width="2"/>
            <circle cx="710" cy="120" r="30" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
            <circle cx="560" cy="260" r="30" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
            <circle cx="710" cy="260" r="30" fill="rgba(20,184,166,0.18)" stroke="#2dd4bf" stroke-width="2"/>
            <rect x="609" y="164" width="52" height="52" rx="12" fill="#0f172a" stroke="#2dd4bf" stroke-width="2.5"/>
            <circle cx="635" cy="190" r="9" fill="#2dd4bf"/>`,
  },
  {
    file: "iot-wifi-attendance.svg",
    tag: "IOT / ESP8266",
    title: "IoT Wi-Fi Attendance",
    subtitle: "Real-time logging & ESP32-CAM prototype",
    accent: "#38bdf8",
    accent2: "#2dd4bf",
    motif: `<rect x="556" y="128" width="156" height="122" rx="18" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/>
            <path d="M598 164 A48 48 0 0 1 670 164" fill="none" stroke="#2dd4bf" stroke-width="3" stroke-linecap="round"/>
            <path d="M612 184 A28 28 0 0 1 656 184" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
            <circle cx="634" cy="204" r="7" fill="#2dd4bf"/>
            <rect x="580" y="268" width="108" height="10" rx="5" fill="rgba(255,255,255,0.15)"/>
            <rect x="580" y="268" width="76" height="10" rx="5" fill="#2dd4bf"/>`,
  },
  {
    file: "automatic-irrigation.svg",
    tag: "IOT / SMART AGRI",
    title: "Automatic Irrigation",
    subtitle: "Soil moisture sensor & pump control",
    accent: "#22c55e",
    accent2: "#0ea5e9",
    motif: `<path d="M635 92 C675 152 694 185 694 216 A59 59 0 1 1 576 216 C576 185 595 152 635 92 Z" fill="rgba(14,165,233,0.2)" stroke="#38bdf8" stroke-width="2.5"/>
            <path d="M635 170 V245 M635 200 C612 188 598 176 594 158 C614 156 628 166 635 186 M635 212 C658 200 672 188 676 170 C656 168 642 178 635 198" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>`,
  },
  {
    file: "line-follower-robot.svg",
    tag: "ROBOTICS / ARDUINO",
    title: "Line Follower Robot",
    subtitle: "Autonomous IR-guided navigation",
    accent: "#a855f7",
    accent2: "#38bdf8",
    motif: `<path d="M518 286 C565 180, 625 270, 665 162 C682 118, 720 110, 748 118" fill="none" stroke="#c084fc" stroke-width="6" stroke-linecap="round"/>
            <circle cx="634" cy="204" r="32" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
            <circle cx="622" cy="196" r="5" fill="#2dd4bf"/>
            <circle cx="646" cy="196" r="5" fill="#2dd4bf"/>
            <path d="M622 216 H646" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>`,
  },
  {
    file: "object-follower-robot.svg",
    tag: "ROBOTICS / SENSORS",
    title: "Object Follower Robot",
    subtitle: "Proximity tracking mobile robot",
    accent: "#6366f1",
    accent2: "#2dd4bf",
    motif: `<rect x="546" y="150" width="66" height="84" rx="14" fill="rgba(99,102,241,0.22)" stroke="#818cf8" stroke-width="2.5"/>
            <path d="M626 166 A42 42 0 0 1 626 218" fill="none" stroke="#2dd4bf" stroke-width="3" stroke-linecap="round"/>
            <path d="M648 148 A68 68 0 0 1 648 236" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
            <circle cx="708" cy="192" r="24" fill="rgba(45,212,191,0.28)" stroke="#2dd4bf" stroke-width="2.5"/>`,
  },
  {
    file: "civic-watch.svg",
    tag: "CIVIC TECH / WEB",
    title: "CivicWatch",
    subtitle: "Ward-level civic issue reporting",
    accent: "#f97316",
    accent2: "#38bdf8",
    motif: `<path d="M635 96 C672 96 700 124 700 160 C700 208 635 278 635 278 C635 278 570 208 570 160 C570 124 598 96 635 96 Z" fill="rgba(249,115,22,0.18)" stroke="#fb923c" stroke-width="2.5"/>
            <circle cx="635" cy="158" r="22" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
            <circle cx="635" cy="158" r="8" fill="#fb923c"/>`,
  },
  {
    file: "bol-sakhi.svg",
    tag: "ANDROID / SAFETY",
    title: "Bol Sakhi",
    subtitle: "Voice-triggered SOS & live location",
    accent: "#ec4899",
    accent2: "#a855f7",
    motif: `<rect x="594" y="88" width="84" height="164" rx="18" fill="#0f172a" stroke="#f472b6" stroke-width="2.5"/>
            <circle cx="636" cy="166" r="28" fill="rgba(236,72,153,0.22)" stroke="#f472b6" stroke-width="2"/>
            <circle cx="636" cy="166" r="46" fill="none" stroke="rgba(168,85,247,0.35)" stroke-width="1.5" stroke-dasharray="5 6"/>
            <text x="636" y="172" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#fce7f3">SOS</text>
            <rect x="618" y="228" width="36" height="5" rx="2.5" fill="rgba(255,255,255,0.3)"/>`,
  },
];

for (const c of cards) {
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
  <rect x="48" y="132" width="164" height="30" rx="15" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)"/>
  <text x="64" y="152" font-family="ui-monospace,SFMono-Regular,monospace" font-size="11.5" font-weight="600" fill="${c.accent}" letter-spacing="0.08em">${c.tag}</text>
  <text x="48" y="218" font-family="system-ui,-apple-system,sans-serif" font-size="40" font-weight="700" fill="#f8fafc" letter-spacing="-1">${c.title}</text>
  <text x="48" y="256" font-family="system-ui,-apple-system,sans-serif" font-size="18" fill="#cbd5e1">${c.subtitle}</text>
  <rect x="48" y="346" width="180" height="2" fill="rgba(255,255,255,0.14)"/>
  <text x="48" y="382" font-family="ui-monospace,SFMono-Regular,monospace" font-size="12" fill="rgba(148,163,184,0.85)">TEJASWINI RAKHUNDE · PORTFOLIO</text>
</svg>`;
  fs.writeFileSync(path.join(projectDir, c.file), svg, "utf8");
}

console.log(`Generated avatar and ${cards.length} project thumbnails.`);
