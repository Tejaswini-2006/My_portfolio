import type { ProjectItem } from "@/types/portfolio";

const GH = "https://github.com/Tejaswini-2006";

/**
 * Featured projects + Hardware/Robotics builds.
 * Every GitHub repository entry below is verified against local clones in `GitHub-Projects/`.
 * Remaining 25 repositories live in `src/data/github-catalog.ts`.
 */
export const projects: ProjectItem[] = [
  {
    slug: "cctv-forensic-search",
    title: "CCTV Forensic Search System",
    repoName: "CCTV",
    shortDescription:
      "Full-stack AI forensic surveillance MVP (FastAPI + YOLOv8n + React 18) enabling natural-language search across multi-camera footage with MP4 evidence clip slicing.",
    category: "AI & Machine Learning",
    status: "Prototype",
    featured: true,
    year: "2026",
    role: "Full-Stack & Computer Vision Developer",
    technologies: ["Python", "FastAPI", "YOLOv8", "OpenCV", "React", "Tailwind CSS", "SQLite"],
    thumbnail: "/images/projects/cctv-forensic.svg",
    gallery: [
      {
        src: "/images/projects/real/cctv-frame-1.jpg",
        caption: "Actual repository frame asset (demo_car_cam1.jpg) used in forensic detection demos.",
      },
      {
        src: "/images/projects/real/cctv-frame-2.jpg",
        caption: "Actual multi-camera detection sample frame (demo_hammer_cam2.jpg).",
      },
    ],
    githubUrl: `${GH}/CCTV`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Automates multi-camera CCTV ingestion, frame sampling, Ultralytics YOLOv8n object detection, centroid/IoU intra-camera tracking, and natural-language event retrieval with cross-camera movement timelines and exported MP4 evidence clips.",
    problemStatement:
      "Security teams and investigators typically scrub through hours of multi-camera CCTV footage manually to locate objects, suspicious events, or movement paths.",
    proposedSolution:
      "Combine a FastAPI computer-vision pipeline with a React 18 investigator console featuring conversational search (`local` regex/rule parser plus optional OpenAI/Gemini providers), bounding-box overlays, audit logs, and auto-seeded demo cameras.",
    features: [
      "Surveillance command dashboard with camera, video, detection & investigation metrics",
      "Video upload & async background frame sampling with YOLOv8n detection",
      "Conversational search chat (local rule parser + optional OpenAI/Gemini mode)",
      "Cross-camera movement timeline & bounding-box canvas overlay viewer",
      "OpenCV/FFmpeg MP4 evidence clip export & investigation audit history",
    ],
    contribution:
      "Built the end-to-end FastAPI backend (`backend/app/`), SQLAlchemy SQLite schema, YOLOv8n + tracker pipeline, and multi-page React 18 console (`frontend/src/pages/`). Auto-seeding startup hook enables immediate local testing.",
    challenges: [
      "Handling non-COCO forensic targets via vision-heuristic fallback alongside YOLOv8n",
      "Balancing async video processing responsiveness with CPU-bound frame sampling",
      "Serving extracted frames and sliced MP4 clips cleanly through Vite proxy + StaticFiles",
    ],
    learningOutcomes: [
      "Designing modular FastAPI routers paired with SQLAlchemy ORM persistence",
      "Connecting OpenCV/Ultralytics detection pipelines to interactive frontend timelines",
      "Separating real inference logic clearly from demo/fallback behavior",
    ],
    architecture: {
      summary:
        "React 18 + Vite console proxying `/api` and `/data` to a FastAPI backend running YOLOv8n, tracking, NLP search parsing, and SQLite.",
      layers: [
        { name: "Frontend UI", detail: "React 18, Vite 5, Tailwind CSS, BoundingBoxCanvas" },
        { name: "API Routers", detail: "FastAPI (auth, cameras, videos, search, detections, evidence)" },
        { name: "CV & NLP Pipeline", detail: "OpenCV sampling, YOLOv8n detector, tracker & NLP parser" },
        { name: "Storage & Media", detail: "SQLite (cctv.db) + extracted frames & sliced MP4 clips" },
      ],
    },
    readme: `# AI-Powered Conversational CCTV Forensic Search System\n\nRepo: ${GH}/CCTV\n\nFull-stack MVP combining FastAPI, SQLAlchemy/SQLite, Ultralytics YOLOv8n, OpenCV, and React 18.\n\n- Real: YOLOv8n detection, Centroid/IoU tracking, MP4 clip slicing, SQLite ORM\n- Fallback/Optional: local regex NLP parser (or OpenAI/Gemini), vision heuristics for non-COCO classes`,
  },
  {
    slug: "hermes-dual-ocr",
    title: "Hermes — Dual-OCR Form Verification",
    repoName: "Hermes",
    shortDescription:
      "Django 5 + EasyOCR + TrOCR + React 19 human-in-the-loop system that extracts handwritten form fields and flags disagreements with green/amber/red trust states.",
    category: "AI & Machine Learning",
    status: "Prototype",
    featured: true,
    year: "2026",
    role: "AI & Full-Stack Developer",
    technologies: ["Python", "Django", "EasyOCR", "TrOCR", "OpenCV", "React"],
    thumbnail: "/images/projects/hermes-ocr.svg",
    gallery: [
      {
        src: "/images/projects/real/hermes-sample-neat.jpg",
        caption: "Actual handwritten test form (neat.jpg) included in the Hermes repository.",
      },
      {
        src: "/images/projects/real/hermes-sample-messy.jpg",
        caption: "Actual messy handwriting stress-test form (messy.jpg) from the repository.",
      },
    ],
    githubUrl: `${GH}/Hermes`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Hermes reduces silent OCR transcription errors on structured paper forms by running two independent OCR engines — EasyOCR and Hugging Face `microsoft/trocr-base-handwritten` — side by side against domain validation rules before human review.",
    problemStatement:
      "Single-model OCR pipelines frequently misread messy handwriting silently, causing bad part numbers, dates, or quantities to enter downstream systems undetected.",
    proposedSolution:
      "Preprocess fixed form crops with OpenCV box-border stripping, run both OCR readers on CPU, assign green/amber/red trust statuses based on agreement + validation rules, and sort flagged fields first in React 19 for quick inline correction and CSV export.",
    features: [
      "Dual OCR readers: EasyOCR (en, CPU) + TrOCR (`microsoft/trocr-base-handwritten`)",
      "OpenCV Otsu thresholding & morphological border removal before inference",
      "Domain validators for Part number, Date (9 formats), Quantity (1–9999) & Batch",
      "Green / Amber / Red trust engine sorting uncertain fields first",
      "Inline React 19 editing, base64 crop previews & RFC-style CSV export",
    ],
    contribution:
      "Implemented the Django 5 `/api/process/` pipeline (`backend/api/pipeline.py`), OpenCV preprocessing, trust evaluation engine, and React 19 Vite reviewer UI (`frontend/src/App.jsx`).",
    challenges: [
      "Stripping printed box lines without clipping handwritten strokes",
      "Handling inconsistent numeric date formats safely across two independent OCR models",
      "Balancing CPU inference latency during local first-run model caching",
    ],
    learningOutcomes: [
      "Multi-model consensus scoring as a practical reliability layer over raw OCR",
      "Image preprocessing techniques using Pillow and OpenCV morphological kernels",
      "Human-in-the-loop UX prioritizing reviewer attention via severity sorting",
    ],
    architecture: {
      summary:
        "Stateless Django 5 API (`DATABASES = {}`) running OpenCV preprocessing, EasyOCR, and TrOCR before returning trust-scored JSON to React 19.",
      layers: [
        { name: "Reviewer UI", detail: "React 19 + Vite 6 upload, crop overlay & CSV export" },
        { name: "Django Endpoint", detail: "POST /api/process/ accepting multipart JPEG/PNG" },
        { name: "Dual OCR Engines", detail: "EasyOCR + Hugging Face TrOCR after border stripping" },
        { name: "Trust Engine", detail: "Agreement check + domain rules → green / amber / red" },
      ],
    },
    readme: `# Hermes — Dual-OCR Handwritten Form Verification System\n\nRepo: ${GH}/Hermes\n\nRuns EasyOCR and TrOCR side by side on fixed form crops, applies validation rules, flags disagreements (green/amber/red), and exports reviewed fields to CSV.`,
  },
  {
    slug: "artisan-connect",
    title: "ArtisanConnect",
    repoName: "ai-artisan-marketplace",
    shortDescription:
      "Voice-first multilingual 'LinkedIn + Marketplace' (React 19 + Django REST) for rural women artisans with QR certificates, Trust Score, simulated escrow & PDF Financial Passports.",
    category: "Full Stack Development",
    status: "Prototype",
    featured: true,
    year: "2026",
    role: "Full-Stack Developer",
    technologies: ["React", "Tailwind CSS", "Python", "Django", "SQLite", "APIs"],
    thumbnail: "/images/projects/artisan-connect.svg",
    gallery: [
      {
        src: "/images/projects/artisan-connect.svg",
        caption: "ArtisanConnect — voice-first marketplace & authenticity architecture.",
      },
    ],
    githubUrl: `${GH}/ai-artisan-marketplace`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "A comprehensive 92-file React 19 + Django REST Framework application enabling rural and home-based women artisans to create product listings by speaking in English, Hindi, or Marathi, verify craft authenticity with QR certificates, participate in timed auctions, bid on custom bulk orders, and download loan-ready Financial Passport PDFs.",
    problemStatement:
      "Rural artisans face language/literacy barriers on e-commerce dashboards, imitation products that undercut fair pricing, isolation from mentors, and zero formal income proof for microfinance loans.",
    proposedSolution:
      "Combine Web Speech API voice listing (Gemini 2.5-flash parser with deterministic offline fallback), 64-bit perceptual hash (`dhash`) copy detection, simulated escrow orders, live 0–100 Artisan Trust Scores, and ReportLab PDF Financial Passports.",
    features: [
      "Multilingual UI & voice-first product listing (`EN / हिंदी / मराठी`)",
      "QR authenticity certificates & resale ownership chain tracking",
      "Artisan Trust Score (0–100) + ReportLab Financial Passport PDF",
      "Perceptual-hash (`dhash`) visual similarity flagging (>=85% match)",
      "Simulated KYC, escrow wallet, timed auctions, custom order bidding & 1-to-1 chat",
    ],
    contribution:
      "Architected four modular Django apps (`accounts`, `marketplace`, `network`, `auctions`) with SimpleJWT authentication and integrated them with a React 19 + Vite 6 + Tailwind v4 frontend.",
    challenges: [
      "Building graceful offline fallback when `GEMINI_API_KEY` is omitted",
      "Preventing duplicate/imitation craft uploads using lightweight perceptual hashing",
      "Clearly separating simulated escrow/KYC demo flows from real payment integrations",
    ],
    learningOutcomes: [
      "Structuring large multi-app Django REST Framework backends cleanly",
      "Combining browser Web Speech APIs with multilingual React Context state",
      "Generating downloadable, structured financial reports with ReportLab",
    ],
    architecture: {
      summary:
        "React 19 SPA with Vite proxy talking to 4 Django REST apps, SQLite database, ReportLab PDFs, Pillow `dhash` engine, and optional Gemini 2.5-flash API.",
      layers: [
        { name: "Frontend", detail: "React 19, Vite 6, Tailwind v4, Web Speech API & QR UI" },
        { name: "DRF Backend", detail: "accounts, marketplace, network & auctions REST apps" },
        { name: "AI & Media", detail: "Gemini voice parser (or fallback), Pillow dhash, ReportLab" },
        { name: "Persistence", detail: "SQLite (db.sqlite3) + local media storage" },
      ],
    },
    readme: `# ArtisanConnect\n\nRepo: ${GH}/ai-artisan-marketplace\n\nVoice-first multilingual marketplace + professional network for artisans built with React 19, Vite 6, Tailwind v4, Django REST Framework, SimpleJWT, Pillow (dhash), and ReportLab.`,
  },
  {
    slug: "agripredict",
    title: "AgriPredict — Crop Yield & Advisory",
    repoName: "Crop-Yield-Prediction-and-Agricultural-Advisory-System-main",
    shortDescription:
      "Full-stack Flask + scikit-learn platform for crop yield prediction, disease risk assessment, fertilizer guidance, bilingual English/Marathi UI & ReportLab PDF reports.",
    category: "AI & Machine Learning",
    status: "Completed",
    featured: true,
    year: "2026",
    role: "ML & Full-Stack Developer",
    technologies: ["Python", "Flask", "scikit-learn", "SQLAlchemy", "NumPy", "Pillow"],
    thumbnail: "/images/projects/agripredict.svg",
    gallery: [
      {
        src: "/images/projects/agripredict.svg",
        caption: "AgriPredict ML & bilingual advisory overview.",
      },
    ],
    githubUrl: `${GH}/Crop-Yield-Prediction-and-Agricultural-Advisory-System-main`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "A multi-module Flask web application bundling pre-trained `scikit-learn` models, NPK rule-based fallbacks, SQLAlchemy user accounts and history, bilingual English/Marathi (`Flask-Babel`) localization, Farmer Connect community tools, and ReportLab PDF exports.",
    problemStatement:
      "Farmers often lack accessible, local-language tools to estimate expected crop yield, evaluate disease risk factors, and document seasonal advisories.",
    proposedSolution:
      "Serve trained `.pkl` models (`yield`, `disease`, `weather`, `fertilizer`) through clean REST endpoints alongside an RGB-heuristic leaf image analyzer, Farmer Connect forum/marketplace, and downloadable PDF advisory summaries.",
    features: [
      "Crop yield, disease risk & rainfall trend prediction endpoints",
      "Fertilizer & crop recommendations with rule-based NPK fallback",
      "Heuristic RGB leaf disease image analyzer (Pillow + NumPy; organic/chemical tips)",
      "Flask-Login accounts, prediction history & ReportLab PDF exports",
      "English & Marathi localization (`Flask-Babel`) + Farmer Connect forum",
    ],
    contribution:
      "Integrated the Flask server (`app.py`), SQLAlchemy ORM models, serialized `scikit-learn` pipelines, Marathi translation files, PDF export utility, and 16 Jinja2 templates.",
    challenges: [
      "Maintaining compatible NumPy/scikit-learn wheel versions for `.pkl` deserialization",
      "Documenting clearly that the leaf analyzer is a Pillow/NumPy RGB heuristic rather than a CNN",
    ],
    learningOutcomes: [
      "Deploying serialized ML pipelines behind authenticated Flask REST APIs",
      "Implementing bilingual `en`/`mr` i18n with `Flask-Babel`",
      "Generating structured user-downloadable reports via ReportLab",
    ],
    architecture: {
      summary:
        "Jinja2/JS frontend communicating with Flask, `Flask-Login`, `Flask-Babel`, serialized ML models, SQLite, ReportLab, and optional OpenWeatherMap.",
      layers: [
        { name: "Presentation", detail: "16 Jinja2 templates, CSS & charts.js" },
        { name: "Flask Server", detail: "Auth, i18n (en/mr), REST prediction routes" },
        { name: "ML & Heuristics", detail: "scikit-learn .pkl pipelines + RGB leaf analyzer" },
        { name: "Data & Reports", detail: "SQLAlchemy SQLite + ReportLab PDF export" },
      ],
    },
    readme: `# AgriPredict\n\nRepo: ${GH}/Crop-Yield-Prediction-and-Agricultural-Advisory-System-main\n\nFlask + scikit-learn decision support platform offering yield prediction, disease risk assessment, fertilizer advice, heuristic leaf checks, Marathi/English i18n, and PDF exports.`,
  },
  {
    slug: "civicwatch-2",
    title: "CivicWatch 2.0",
    repoName: "idea_forge_civic_watch",
    shortDescription:
      "Multimodal AI civic grievance platform (IDEA//FORGE) with Gemini 1.5 Flash triage, 50m duplicate clustering, dynamic SLAs, Leaflet heatmaps & AI proof-of-fix verification.",
    category: "Hackathons & Innovation",
    status: "Prototype",
    featured: true,
    year: "2026",
    role: "Full-Stack & AI Developer",
    technologies: ["JavaScript", "HTML", "CSS", "Firebase", "Gemini AI", "APIs"],
    thumbnail: "/images/projects/civic-watch.svg",
    gallery: [
      {
        src: "/images/projects/civic-watch.svg",
        caption: "CivicWatch 2.0 public accountability & AI triage architecture.",
      },
    ],
    githubUrl: `${GH}/idea_forge_civic_watch`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Built for IDEA//FORGE (Track 1 PS #2), CivicWatch 2.0 replaces opaque municipal complaint portals with a public ledger combining Hindi/Marathi/English voice & photo reporting, Gemini multimodal triage, dynamic SLAs, and comparative before/after proof-of-fix verification.",
    problemStatement:
      "Traditional civic portals suffer from high-friction forms, opaque ticket status ('black hole' effect), ghost resolutions without proof, and fragmented duplicate complaints.",
    proposedSolution:
      "Analyze photo/voice submissions with Gemini 1.5 Flash into structured severity & BMC department JSON, cluster duplicates within 50m into community upvotes, enforce 24h/72h/7d SLA clocks, and require AI-checked 'After' photos before closing tickets.",
    features: [
      "Zero-friction photo, video & Hindi/Marathi/English voice reporting",
      "Gemini 1.5 Flash triage returning severity (1–10), safety risk & authenticity checks",
      "50m geospatial duplicate clustering + atomic community upvoting",
      "Colour-coded Leaflet map, density heatmap & Ward Scorecard v2 leaderboard",
      "AI comparative proof-of-fix & one-click RTI notice generator (EN/MR)",
    ],
    contribution:
      "Built the client reporting/dashboard pages, Firestore ledger rules, `ai.js` multimodal structured-output pipeline, SLA escalation logic, and officer portal.",
    challenges: [
      "Preventing duplicate ticket noise using 50m proximity checks",
      "Constraining multimodal AI responses into reliable JSON schemas",
      "Designing editable 'AI Understood This As...' confirmation UX",
    ],
    learningOutcomes: [
      "Applying multimodal LLMs responsibly with human-in-the-loop confirmation",
      "Geospatial clustering and real-time Firestore security rules",
      "Designing public-accountability workflows and automated escalation states",
    ],
    architecture: {
      summary:
        "Static web client backed by Firebase Auth/Firestore, Leaflet mapping, and Gemini 1.5 Flash multimodal triage.",
      layers: [
        { name: "Citizen UI", detail: "report.html, issues.html, Leaflet map & RTI generator" },
        { name: "AI Triage", detail: "Gemini 1.5 Flash JSON extraction & before/after checks" },
        { name: "Public Ledger", detail: "Firestore rules, 50m dedupe & 24h/72h/7d SLA flags" },
        { name: "Officer Portal", detail: "admin.html role-protected status & proof-of-fix upload" },
      ],
    },
    readme: `# CivicWatch 2.0\n\nRepo: ${GH}/idea_forge_civic_watch\n\nAI-powered civic grievance and infrastructure triage platform built for IDEA//FORGE Track 1 PS #2 using HTML/CSS/JS, Firebase Firestore, Leaflet, and Gemini 1.5 Flash.`,
  },
  {
    slug: "aervis-sih2026",
    title: "AERVIS — SIH 2026 (SIH26263)",
    repoName: "SIH2026-Phoeniix-SIH26263",
    shortDescription:
      "Smart India Hackathon 2026 prototype (Team Phoeniix) for APAAR ID-based AICTE student admission validation, duplicate flagging & explainable weighted risk scoring.",
    category: "Hackathons & Innovation",
    status: "Prototype",
    featured: true,
    year: "2026",
    role: "Frontend & Architecture Developer (Team Phoeniix)",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    thumbnail: "/images/projects/aervis-sih.svg",
    gallery: [
      {
        src: "/images/projects/aervis-sih.svg",
        caption: "AERVIS regulatory intelligence dashboard concept (SIH26263).",
      },
    ],
    githubUrl: `${GH}/SIH2026-Phoeniix-SIH26263`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Interactive React 19 + TypeScript + Vite 8 dashboard prototype created for Smart India Hackathon 2026 (`SIH26263`, Idea ID `225440`). Features synthetic student enrollment records, deterministic risk scoring, and a `Cmd+K` Command Palette. Demo video: https://youtu.be/8_OMO8CFnLA",
    problemStatement:
      "Verifying student enrollment quotas, intake overruns, and cross-institution duplicate admissions across AICTE-approved institutions requires transparent, explainable review tools.",
    proposedSolution:
      "Build an 8-view regulatory intelligence dashboard with a deterministic weighted risk engine (Intake Overrun 30%, Duplicates 25%, Exceptions 20%, Late Submission 15%, Corroboration Gap 10%), drill-down drawers, and transparent formula cards.",
    features: [
      "8 interactive views (Overview, Institutions, Enrolment Records, Submissions, Exceptions, Risk Intelligence, Audit Cases, Reports)",
      "Deterministic, explainable weighted risk scoring engine (`src/utils/engine.ts`)",
      "Collapsible sidebar, slide-over detail drawers & `Cmd+K` Command Palette",
      "Honest prototype disclaimer banner persisted in `localStorage`",
    ],
    contribution:
      "Developed the client-side React 19 + TypeScript architecture, hash router, synthetic seed dataset, explainable scoring engine, and UI component system. *(No live AICTE/APAAR backend wired yet.)*",
    challenges: [
      "Designing explainable risk indicators without falsely labeling institutions as fraudulent",
      "Managing dense regulatory tables cleanly with keyboard shortcuts and drawers",
    ],
    learningOutcomes: [
      "Building scalable multi-view TypeScript SPAs with clear data-vs-engine separation",
      "Transparently documenting prototype boundaries vs. live backend integrations",
    ],
    architecture: {
      summary:
        "Client-side React 19 + TypeScript + Vite 8 prototype powered by synthetic seed data and a deterministic risk engine.",
      layers: [
        { name: "Shell & Routing", detail: "App.tsx, AppContext, custom hash router & Cmd+K palette" },
        { name: "Seed Data", detail: "Synthetic institutions, APAAR records & exceptions" },
        { name: "Risk Engine", detail: "engine.ts weighted formula & severity thresholds" },
        { name: "8 Views & Drawers", detail: "KPIs, tables, audit workflows & reporting UI" },
      ],
    },
    readme: `# AERVIS — SIH 2026 Prototype\n\nRepo: ${GH}/SIH2026-Phoeniix-SIH26263\n\nClient-side React 19 + TypeScript dashboard prototype for AICTE APAAR ID verification & explainable risk intelligence (Team Phoeniix, SIH26263).\nDemo Video: https://youtu.be/8_OMO8CFnLA`,
  },
  {
    slug: "campuspilot",
    title: "CampusPilot — Smart Study Planner",
    repoName: "campuscapito",
    shortDescription:
      "Adaptive, priority-driven study & exam planner with +1/+3/+7 spaced repetition, risk detection, CSV/iCalendar export, hardened Gemini proxy & live Vercel deployment.",
    category: "Full Stack Development",
    status: "Completed",
    featured: true,
    year: "2026",
    role: "Full-Stack Developer",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Express", "Gemini AI", "APIs"],
    thumbnail: "/images/projects/campuspilot.svg",
    gallery: [
      {
        src: "/images/projects/campuspilot.svg",
        caption: "CampusPilot priority scheduling & secure serverless AI proxy.",
      },
    ],
    githubUrl: `${GH}/campuscapito`,
    liveUrl: "https://campuscapito.vercel.app/",
    isPlaceholderLinks: false,
    overview:
      "Deployed live on Vercel, CampusPilot dynamically ranks syllabus topics using exam weightage, difficulty, confidence, and days left, schedules spaced-repetition revisions (+1, +3, +7 days), flags at-risk subjects, and includes a hardened serverless AI assistant proxy with Vitest test coverage.",
    problemStatement:
      "Students often enter exam season without a structured plan, over-revising easy topics while neglecting high-weightage weak areas and spaced repetition.",
    proposedSolution:
      "Compute daily proportional study schedules using a transparent priority formula, run Recharts analytics, export safe CSV/RFC-5545 `.ics` calendars, and guard Gemini calls behind a rate-limited server proxy with Zod validation and offline fallback.",
    features: [
      "Dynamic priority formula with +1/+3/+7 spaced-repetition slots",
      "Risk detection engine (Safe / At Risk / Critical) & Recharts analytics",
      "Formula-injection-safe CSV export & RFC 5545 `.ics` calendar export",
      "Hardened serverless `/api/assistant` proxy (Zod, 16KB cap, IP rate limiting, CSP)",
      "Deterministic offline fallback when `GEMINI_API_KEY` is unset + Vitest tests",
    ],
    contribution:
      "Implemented the React 19 strict TypeScript planner, scheduling/risk algorithms, security hardening (`SECURITY.md`, `vercel.json` CSP), serverless proxy, and automated unit tests.",
    challenges: [
      "Defending against prompt injection and formula injection in exported CSV files",
      "Avoiding timezone day-shift bugs via strict local `YYYY-MM-DD` arithmetic",
    ],
    learningOutcomes: [
      "Hardening serverless AI endpoints on Vercel (rate limiting, Zod, strict headers)",
      "Writing deterministic algorithms tested with Vitest",
    ],
    architecture: {
      summary:
        "React 19 strict TypeScript SPA deployed on Vercel with a hardened `api/assistant.ts` serverless Gemini proxy and Zod-validated `localStorage`.",
      layers: [
        { name: "Frontend SPA", detail: "React 19, TypeScript strict, Tailwind v4, Recharts" },
        { name: "Scheduling Core", detail: "planner.ts, risk.ts, CSV/.ics export + Vitest" },
        { name: "Security Proxy", detail: "api/assistant.ts & server.ts (rate limit + Zod)" },
        { name: "AI & Fallback", detail: "Gemini via @google/genai + offline rule-based fallback" },
      ],
    },
    readme: `# CampusPilot – Smart Study & Exam Planner\n\nRepo: ${GH}/campuscapito\nLive: https://campuscapito.vercel.app/\n\nAdaptive study scheduler with +1/+3/+7 spaced repetition, risk detection, CSV/.ics exports, hardened serverless Gemini proxy, CSP headers, and Vitest tests.`,
  },
  {
    slug: "aegis-banking-ai",
    title: "Aegis Banking AI",
    repoName: "aegis-banking-app",
    shortDescription:
      "Adaptive voice-assisted banking simulator for rural & elderly users (SBI Hackathon @ GFF 2026) with dual UI mode, vernacular Web Speech NLU & scam-shield override.",
    category: "Hackathons & Innovation",
    status: "Prototype",
    featured: true,
    year: "2026",
    role: "Creator & Developer",
    technologies: ["HTML", "CSS", "JavaScript", "Vite"],
    thumbnail: "/images/projects/aegis-banking.svg",
    gallery: [
      {
        src: "/images/projects/aegis-banking.svg",
        caption: "Aegis Banking AI — dual-mode adaptive UX & Guardian Shield simulation.",
      },
    ],
    githubUrl: `${GH}/aegis-banking-app`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Submitted for SBI Hackathon @ Global Fintech Fest 2026 (Digital Adoption track), Aegis Banking AI contrasts a cluttered legacy dashboard against a simplified vernacular voice-first mode and demonstrates simulated AnyDesk scam interception.",
    problemStatement:
      "Rural and elderly banking users struggle with dense mobile banking menus and remain vulnerable to social-engineering and remote-access scam attacks.",
    proposedSolution:
      "Provide an adaptive UX toggle (`Normal` vs `Aegis Mode`), 6-locale Web Speech API voice interaction (`hi-IN`, `mr-IN`, `en-IN`, `gu-IN`, `ta-IN`, `te-IN`), high-contrast/font-size controls, and a simulated threat-override shield blocking transfers during active scam alerts.",
    features: [
      "Dual interface simulator (`Normal` legacy dashboard vs simplified `Aegis Mode`)",
      "6-locale Web Speech API voice input & spoken alerts with fallback simulator",
      "Guardian Shield simulation blocking transfers during Phone Scam (AnyDesk) state",
      "Interactive transfer validator, receipt modal & `en-IN` formatted passbook",
      "Accessibility toolbar (text size scaling, high-contrast mode, balance masking) + 8 unit tests",
    ],
    contribution:
      "Built `src/aegis-engine.js`, controller (`script.js`), responsive high-contrast styling, and 8 Node unit tests (`node --test`). *(All banking state is simulated in-browser.)*",
    challenges: [
      "Handling missing/blocked browser SpeechRecognition cleanly via fallback simulation",
      "Validating amounts strictly (NaN, overdrafts, ₹1,00,000 limit) in pure JS",
    ],
    learningOutcomes: [
      "Designing inclusive, accessible UIs for low-literacy and elderly users",
      "Unit testing pure JavaScript state engines using Node's built-in test runner",
    ],
    architecture: {
      summary:
        "Client-side Vite + ES6 module simulator connecting Web Speech APIs to an in-memory `AegisEngine` state and validation engine.",
      layers: [
        { name: "UI & Themes", detail: "index.html + styles.css with high-contrast overrides" },
        { name: "Controller", detail: "script.js DOM orchestration & Web Speech API" },
        { name: "AegisEngine", detail: "Rule-based NLU, transfer validator & threat shield" },
        { name: "Tests", detail: "8 unit tests in test/aegis-engine.test.js (node --test)" },
      ],
    },
    readme: `# Aegis Banking AI\n\nRepo: ${GH}/aegis-banking-app\n\nSBI Hackathon @ GFF 2026 submission simulating adaptive voice-assisted banking and remote-scam interception for rural & elderly users.`,
  },
  {
    slug: "bol-sakhi",
    title: "BolSakhi — Voice Safety Android App",
    repoName: "BolSakhi",
    shortDescription:
      "Kotlin & Jetpack Compose Android app running a foreground listening service for distress keywords ('help', 'bachao', 'madad') with automated SMS & live GPS updates.",
    category: "Hackathons & Innovation",
    status: "Completed",
    featured: true,
    year: "2026",
    role: "Android Developer",
    technologies: ["Kotlin", "Jetpack Compose", "Android", "APIs"],
    thumbnail: "/images/projects/bol-sakhi.svg",
    gallery: [
      {
        src: "/images/projects/bol-sakhi.svg",
        caption: "BolSakhi foreground voice-trigger & live GPS SMS pipeline.",
      },
    ],
    githubUrl: `${GH}/BolSakhi`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Lightweight Kotlin & Jetpack Compose Android application (`minSdk = 26`, `targetSdk = 35`) offering hands-free emergency alerting via a persistent foreground service (`SafetyService`) listening with Android `SpeechRecognizer` (`en-IN`).",
    problemStatement:
      "In emergency situations, manually unlocking a phone and navigating multiple menus to call or text for help can be slow or unsafe.",
    proposedSolution:
      "Run a `START_STICKY` foreground service that continuously listens for multilingual distress keywords (`help`, `bachao`, `madad`), immediately fires a multipart SMS alert, and shares live Google Maps GPS coordinates every 60s for up to 15 updates.",
    features: [
      "Emergency contact management persisted locally in `SharedPreferences`",
      "Runtime permission orchestration including Android 13+ `POST_NOTIFICATIONS`",
      "`START_STICKY` foreground service (`microphone|location`) with ongoing notification",
      "Automated SMS + Google Maps GPS link dispatch every 60s (×15 updates)",
      "Jetpack Compose UI with Start Protection, Stop & Test SMS controls",
    ],
    contribution:
      "Implemented `MainActivity.kt`, `SafetyService.kt`, `AndroidManifest.xml` foreground service permissions, and Play Services `FusedLocationProviderClient` integration.",
    challenges: [
      "Handling Android API < 31 vs 31+ `SmsManager` compatibility cleanly",
      "Auto-restarting `SpeechRecognizer` gracefully after recoverable errors",
    ],
    learningOutcomes: [
      "Managing Android foreground service types and runtime permission flows",
      "Integrating `FusedLocationProviderClient` and multipart SMS dispatch in Kotlin",
    ],
    architecture: {
      summary:
        "Jetpack Compose UI launching a persistent `SafetyService` combining `SpeechRecognizer`, `FusedLocationProviderClient`, and `SmsManager`.",
      layers: [
        { name: "Compose UI", detail: "MainActivity.kt + SharedPreferences contacts" },
        { name: "Permissions", detail: "Mic, SMS, Fine/Coarse Location & Notifications" },
        { name: "Foreground Service", detail: "SafetyService.kt + SpeechRecognizer loop" },
        { name: "Alert Dispatch", detail: "FusedLocationProviderClient + multipart SmsManager" },
      ],
    },
    readme: `# BolSakhi\n\nRepo: ${GH}/BolSakhi\n\nKotlin & Jetpack Compose Android safety app with foreground voice-trigger detection ('help', 'bachao', 'madad') and automated live-location SMS alerts.`,
  },
  {
    slug: "quickbite-food-ordering",
    title: "QuickBite — Food Ordering App",
    repoName: "Cognetix_FoodOrderingApp",
    shortDescription:
      "Full-stack MERN food ordering & delivery app (Cognetix Internship Task 6) with JWT auth, veg/non-veg filters, server-verified checkout & 5-stage order tracking.",
    category: "Full Stack Development",
    status: "Completed",
    featured: true,
    year: "2026",
    role: "Full-Stack Developer Intern",
    technologies: ["React", "Node.js", "Express", "MongoDB", "CSS"],
    thumbnail: "/images/projects/quickbite.svg",
    gallery: [
      {
        src: "/images/projects/quickbite.svg",
        caption: "QuickBite MERN architecture & 5-stage order tracking.",
      },
    ],
    githubUrl: `${GH}/Cognetix_FoodOrderingApp`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Developed during the Cognetix Technology Full-Stack Developer Internship (Task 6), QuickBite is a complete React 18 + Node.js/Express + MongoDB application with role-based access (`user` vs `admin`), server-verified cart pricing, and automated test checks (15/15 passing).",
    problemStatement:
      "Food ordering workflows require reliable client-server price validation, role-protected order fulfillment, and clear visual feedback from order placement to delivery.",
    proposedSolution:
      "Build a REST API using Express 4.21 and Mongoose 8.9 that recomputes totals server-side, authenticates routes with JWT + `bcryptjs`, and drives a mobile-first React 18 UI with a 5-stage order progress stepper.",
    features: [
      "6 food categories, search, sorting & Veg/Non-Veg dietary toggles",
      "JWT authentication with `bcryptjs` hashing & Protected/Admin routes",
      "Server-verified checkout pricing & persistent React Context cart",
      "Interactive 5-stage order status stepper (`Placed → Delivered`)",
      "Admin fulfillment portal + `/api/health` endpoint (15/15 tests passing)",
    ],
    contribution:
      "Developed both the Express/MongoDB backend (`backend/`) and React 18 Vite frontend (`frontend/`), including auth middleware, validation, and responsive design across 360px–1440px.",
    challenges: [
      "Ensuring client-tampered cart totals cannot bypass server-side price verification",
      "Structuring Axios interceptors cleanly for automatic JWT attachment and 401 handling",
    ],
    learningOutcomes: [
      "Building complete MERN REST APIs with Mongoose schemas and role-based middleware",
      "Writing responsive mobile-first ordering interfaces with React Context",
    ],
    architecture: {
      summary:
        "React 18 + Vite 6 SPA talking over JWT-authenticated Axios requests to an Express 4.21 + MongoDB (Mongoose) REST server.",
      layers: [
        { name: "Frontend", detail: "React 18, React Router v6, AuthContext & CartContext" },
        { name: "API Gateway", detail: "Express 4.21, express-validator, Morgan & CORS" },
        { name: "Auth & RBAC", detail: "JWT Bearer tokens + bcryptjs password hashing" },
        { name: "Database", detail: "MongoDB via Mongoose 8.9 (User, FoodItem, Order)" },
      ],
    },
    readme: `# QuickBite — Full-Stack Online Food Ordering App\n\nRepo: ${GH}/Cognetix_FoodOrderingApp\n\nCognetix Technology Internship Task 6 built with React 18, Vite 6, Express 4.21, MongoDB/Mongoose 8.9, JWT, and bcryptjs.`,
  },
  {
    slug: "student-performance-prediction",
    title: "Student Performance Prediction",
    repoName: "student-performance-mini-project",
    shortDescription:
      "Machine learning dashboard (Python + scikit-learn + Streamlit + Plotly) predicting final math grades early without midterm scores to support timely intervention.",
    category: "AI & Machine Learning",
    status: "Completed",
    featured: true,
    year: "2026",
    role: "ML Developer",
    technologies: ["Python", "scikit-learn", "Streamlit", "Pandas", "Plotly"],
    thumbnail: "/images/projects/student-perf.svg",
    gallery: [
      {
        src: "/images/projects/student-perf.svg",
        caption: "Random Forest pipeline & Streamlit analytics dashboard.",
      },
    ],
    githubUrl: `${GH}/student-performance-mini-project`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Interactive ML web app trained on the UCI Student Performance mathematics dataset (395 rows × 33 columns) predicting final grade `G3` (0–20) using 30 study, attendance, and demographic inputs — intentionally excluding `G1`/`G2` midterm scores for early-term intervention.",
    problemStatement:
      "Educators often discover struggling students only after midterm exams, leaving limited time for academic support.",
    proposedSolution:
      "Train a `RandomForestRegressor` pipeline with `OneHotEncoder` (MAE 2.998, RMSE 3.795, R² 0.298 vs Linear Regression MAE 3.395) and serve interactive predictions, preset profiles, and Plotly feature-importance visuals via Streamlit.",
    features: [
      "30-feature early-intervention form (excludes `G1`/`G2` midterm scores)",
      "One-click preset student profiles for instant demonstration",
      "Model comparison benchmarks (`Random Forest` vs `Linear Regression`)",
      "Interactive Plotly feature-importance & prediction visuals",
      "7 automated pipeline & metric checks in `test_app.py`",
    ],
    contribution:
      "Trained and serialized the scikit-learn pipelines, built the Streamlit dashboard (`app.py`), documented honest evaluation metrics, and added automated verification tests.",
    challenges: [
      "Avoiding target leakage by dropping midterm grades (`G1`, `G2`) during training",
      "Handling mixed categorical and numeric UCI attributes inside a single pipeline",
    ],
    learningOutcomes: [
      "Evaluating regressors honestly with MAE, RMSE, and R² on unseen splits",
      "Packaging trained scikit-learn pipelines into clean interactive Streamlit apps",
    ],
    architecture: {
      summary:
        "Offline training script producing a serialized `OneHotEncoder + RandomForestRegressor` pipeline loaded directly by Streamlit + Plotly.",
      layers: [
        { name: "Dataset", detail: "UCI student-mat.csv (395 rows, 80/20 split)" },
        { name: "ML Pipeline", detail: "OneHotEncoder + RandomForestRegressor (.pkl)" },
        { name: "Dashboard UI", detail: "Streamlit app.py + Plotly interactive charts" },
        { name: "Tests", detail: "test_app.py (7 automated pipeline & metric checks)" },
      ],
    },
    readme: `# Student Performance Prediction Dashboard\n\nRepo: ${GH}/student-performance-mini-project\n\nRandom Forest regression model (MAE 2.998, RMSE 3.795, R² 0.298) predicting G3 grades early using Python, scikit-learn, Streamlit, and Plotly.`,
  },
  {
    slug: "quiz-master-pro",
    title: "Quiz Master Pro",
    repoName: "quiz-master-pro",
    shortDescription:
      "Interactive timed quiz platform (React 18 + TypeScript + Supabase Auth/PostgreSQL + Radix UI) with RLS, offline question bank fallback & diagnostic answer reviews.",
    category: "Full Stack Development",
    status: "Completed",
    featured: true,
    year: "2026",
    role: "Full-Stack Developer",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite"],
    thumbnail: "/images/projects/quiz-master.svg",
    gallery: [
      {
        src: "/images/projects/quiz-master.svg",
        caption: "Quiz Master Pro timed exam & Supabase RLS architecture.",
      },
    ],
    githubUrl: `${GH}/quiz-master-pro`,
    liveUrl: null,
    isPlaceholderLinks: false,
    overview:
      "Full-featured 96-file React 18 + TypeScript + Supabase assessment app featuring authenticated and one-click Guest modes, configurable timers with auto-submit, question navigator grids, automatic pass/fail scoring, and historical progress dashboards.",
    problemStatement:
      "Many simple quiz web apps lack offline resilience, detailed question-by-question review breakdowns, and persistent score tracking across sessions.",
    proposedSolution:
      "Pair Supabase Auth & PostgreSQL (with Row Level Security on `profiles`, `questions`, and `quiz_results`) with a seamless offline local question bank and `localStorage` fallback so quizzes work reliably anywhere.",
    features: [
      "Supabase Auth email/password login + instant Guest mode",
      "Category & difficulty filtering with 5/10/15-min countdown timers & auto-submit",
      "Interactive question jumper grid tracking answered vs. unanswered items",
      "Diagnostic score reviews (≥60% pass badge) & historical attempt stats",
      "Responsive Radix UI + Tailwind CSS design system with TanStack Query",
    ],
    contribution:
      "Built the React 18 + TypeScript frontend, AuthContext, Supabase PostgreSQL integration with offline fallback, scoring diagnostics, and Vitest test setup.",
    challenges: [
      "Keeping Guest offline attempts and authenticated Supabase results cleanly synchronized",
      "Ensuring timer auto-submit reliably captures final state without race conditions",
    ],
    learningOutcomes: [
      "Integrating Supabase Auth and Row Level Security into React/TypeScript SPAs",
      "Designing resilient dual-mode (cloud + local fallback) data layers",
    ],
    architecture: {
      summary:
        "React 18 + TypeScript SPA powered by TanStack React Query, Supabase Auth/PostgreSQL (RLS), and an offline `localStorage` fallback bank.",
      layers: [
        { name: "Frontend UI", detail: "React 18, TypeScript, Radix UI, Tailwind CSS 3" },
        { name: "State & Routing", detail: "AuthProvider, React Router v6 & TanStack Query" },
        { name: "Cloud Backend", detail: "Supabase Auth + PostgreSQL with RLS" },
        { name: "Offline Fallback", detail: "questionsData.ts + localStorage caching" },
      ],
    },
    readme: `# Quiz Master Pro\n\nRepo: ${GH}/quiz-master-pro\n\nTimed MCQ exam platform built with React 18, TypeScript, Vite 5, Tailwind CSS, Radix UI, TanStack Query, and Supabase (with offline fallback).`,
  },

  // HARDWARE, IOT & ROBOTICS BUILDS (Preserved from portfolio — no GitHub repo uploaded yet)
  {
    slug: "esp32-drone",
    title: "ESP32 Drone",
    shortDescription:
      "Compact Wi-Fi-enabled quadcopter hardware prototype built around the ESP32 microcontroller for embedded flight control experimentation.",
    category: "Robotics",
    status: "Hardware Build",
    featured: false,
    year: "2026",
    role: "Embedded & Hardware Builder",
    technologies: ["ESP32", "C++", "Arduino"],
    thumbnail: "/images/projects/esp32-drone.svg",
    gallery: [
      {
        src: "/images/projects/esp32-drone.svg",
        caption: "Hardware build overview — add prototype photos when ready.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Lightweight microcontroller-based quadcopter hardware prototype exploring wireless control links, IMU feedback, and PWM motor actuation.",
    problemStatement:
      "Commercial flight controllers abstract away low-level control loops, making hands-on embedded flight tuning harder to learn.",
    proposedSolution:
      "Combine an ESP32 board, IMU attitude sensors, and PWM motor drivers for iterative educational bench testing.",
    features: [
      "ESP32 wireless control link over Wi-Fi",
      "IMU accelerometer/gyroscope attitude reading",
      "PWM motor control loop on modular frame",
    ],
    architecture: {
      summary: "Real-time embedded loop on ESP32 receiving wireless commands.",
      layers: [
        { name: "Control Input", detail: "Wi-Fi command packets" },
        { name: "Controller", detail: "ESP32 microcontroller" },
        { name: "Sensors", detail: "IMU attitude feedback" },
        { name: "Actuation", detail: "Motor drivers/ESCs & motors" },
      ],
    },
    readme: `# ESP32 Drone\n\nHardware prototype — add wiring diagram, firmware repo link, and bench-test photos when published.`,
  },
  {
    slug: "iot-wifi-attendance-system",
    title: "IoT Wi-Fi Attendance System",
    shortDescription:
      "Smart Wi-Fi attendance logger built with ESP8266 alongside an ESP32-CAM and Python face-recognition door lock prototype (per ATS resume).",
    category: "IoT & Embedded Systems",
    status: "Hardware Build",
    featured: false,
    year: "2026",
    role: "IoT & Software Developer",
    technologies: ["ESP8266", "ESP32", "Python", "C++", "APIs"],
    thumbnail: "/images/projects/iot-wifi-attendance.svg",
    gallery: [
      {
        src: "/images/projects/iot-wifi-attendance.svg",
        caption: "IoT Wi-Fi attendance & ESP32-CAM prototype overview.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Listed in ATS resume as ESP8266 Smart Attendance and Face Recognition Door Lock: automated Wi-Fi attendance logging paired with an ESP32-CAM + Python access prototype.",
    problemStatement:
      "Manual paper attendance sheets are slow, error-prone, and difficult to aggregate.",
    proposedSolution:
      "Use Wi-Fi-connected ESP8266 nodes for automated timestamped attendance logging plus an ESP32-CAM Python recognition prototype.",
    features: [
      "Real-time Wi-Fi attendance logging with ESP8266",
      "Companion ESP32-CAM + Python face-recognition prototype",
      "Low-cost microcontroller design for classroom demos",
    ],
    architecture: {
      summary: "Edge ESP nodes transmitting attendance events over local Wi-Fi.",
      layers: [
        { name: "Edge Device", detail: "ESP8266 & ESP32-CAM" },
        { name: "Transport", detail: "Local Wi-Fi HTTP requests" },
        { name: "Processing", detail: "Python logging & recognition prototype" },
        { name: "Records", detail: "Timestamped attendance logs" },
      ],
    },
    readme: `# IoT Wi-Fi Attendance System\n\nHardware build documented in resume — add firmware repository link when published.`,
  },
  {
    slug: "automatic-irrigation-system",
    title: "Automatic Irrigation System",
    shortDescription:
      "Sensor-driven smart watering prototype that toggles a relay-controlled pump automatically based on soil moisture thresholds.",
    category: "IoT & Embedded Systems",
    status: "Hardware Build",
    featured: false,
    year: "2025",
    role: "Embedded Systems Developer",
    technologies: ["Arduino", "ESP8266", "C++"],
    thumbnail: "/images/projects/automatic-irrigation.svg",
    gallery: [
      {
        src: "/images/projects/automatic-irrigation.svg",
        caption: "Automated soil-moisture irrigation loop.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Closed-loop embedded watering prototype conserving water by activating irrigation only when measured soil moisture drops below calibrated dryness thresholds.",
    problemStatement:
      "Manual watering leads to inconsistent moisture levels and avoidable freshwater waste.",
    proposedSolution:
      "Read analog soil moisture continuously on Arduino/ESP8266 and switch a relay-isolated pump automatically.",
    features: [
      "Automated moisture-threshold sensing loop",
      "Relay-switched water pump actuation",
      "Low-power hardware suited for smart-agri demos",
    ],
    architecture: {
      summary: "Closed-loop soil sensing driving relay pump control.",
      layers: [
        { name: "Sensing", detail: "Soil moisture sensor" },
        { name: "Controller", detail: "Arduino / ESP8266 threshold logic" },
        { name: "Switching", detail: "Relay isolation module" },
        { name: "Actuation", detail: "DC water pump" },
      ],
    },
    readme: `# Automatic Irrigation System\n\nHardware build — add sketch repository link and wiring diagram when published.`,
  },
  {
    slug: "line-follower-robot",
    title: "Line Follower Robot",
    shortDescription:
      "Autonomous differential-drive robot that tracks high-contrast floor paths using infrared (IR) sensor feedback.",
    category: "Robotics",
    status: "Hardware Build",
    featured: false,
    year: "2024",
    role: "Robotics Builder",
    technologies: ["Arduino", "C", "C++"],
    thumbnail: "/images/projects/line-follower-robot.svg",
    gallery: [
      {
        src: "/images/projects/line-follower-robot.svg",
        caption: "Autonomous IR line-follower robotics build.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Autonomous mobile robot detecting surface reflectance transitions via IR sensors to steer left/right motors smoothly along a track.",
    problemStatement:
      "Autonomous navigation requires low-latency sensor sampling and responsive motor steering without remote control.",
    proposedSolution:
      "Pair an IR sensor array with Arduino firmware and an H-bridge motor driver on a differential-drive chassis.",
    features: [
      "Autonomous path tracking via IR reflectance array",
      "Differential motor steering through H-bridge driver",
      "Reliable chassis built during foundational robotics training",
    ],
    architecture: {
      summary: "Sense-decide-act embedded loop running on Arduino.",
      layers: [
        { name: "Sensors", detail: "IR emitter/receiver array" },
        { name: "Logic", detail: "Arduino steering firmware" },
        { name: "Driver", detail: "H-bridge motor driver" },
        { name: "Mobility", detail: "Two-wheel differential chassis" },
      ],
    },
    readme: `# Line Follower Robot\n\nRobotics build — add Arduino sketch link and demo video when published.`,
  },
  {
    slug: "object-follower-robot",
    title: "Object Follower Robot",
    shortDescription:
      "Autonomous robot detecting nearby moving targets with proximity sensors and maintaining a safe following distance.",
    category: "Robotics",
    status: "Hardware Build",
    featured: false,
    year: "2024",
    role: "Robotics Builder",
    technologies: ["Arduino", "C", "C++"],
    thumbnail: "/images/projects/object-follower-robot.svg",
    gallery: [
      {
        src: "/images/projects/object-follower-robot.svg",
        caption: "Proximity-guided object follower robotics build.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Reactive wheeled robot using ultrasonic/IR proximity sensors to detect nearby targets and steer smoothly without colliding.",
    problemStatement:
      "Maintaining target-following behavior requires balancing approach motion with a safe stop deadband.",
    proposedSolution:
      "Evaluate distance and side proximity inputs on Arduino to command forward, pivot, or stop states via DC motors.",
    features: [
      "Real-time proximity sensing for target tracking",
      "Safe distance deadband to avoid collisions",
      "Differential motor control for directional turns",
    ],
    architecture: {
      summary: "Proximity feedback loop mapping range readings to wheel commands.",
      layers: [
        { name: "Sensing", detail: "Ultrasonic / IR sensors" },
        { name: "Controller", detail: "Arduino safe-follow thresholds" },
        { name: "Driver", detail: "Dual H-bridge motor driver" },
        { name: "Mobility", detail: "Battery-powered wheeled chassis" },
      ],
    },
    readme: `# Object Follower Robot\n\nRobotics build — add Arduino sketch link and demo photos when published.`,
  },
];

export const projectCategories = [
  "All",
  "AI & Machine Learning",
  "Full Stack Development",
  "Web Development",
  "Hackathons & Innovation",
  "IoT & Embedded Systems",
  "Robotics",
  "Python & Programming",
] as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
