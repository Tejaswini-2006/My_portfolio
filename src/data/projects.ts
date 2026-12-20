import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "green-cover-loss",
    title: "Green Cover Loss",
    shortDescription:
      "Geospatial and AI-assisted monitoring concept for tracking deforestation, vegetation loss, and urban green cover changes over time.",
    category: "AI / ML",
    status: "Placeholder",
    featured: true,
    year: "2026",
    role: "Developer · Replace with exact role",
    technologies: ["Python", "Next.js", "Tailwind CSS", "APIs"],
    thumbnail: "/images/projects/green-cover-loss.svg",
    gallery: [
      {
        src: "/images/projects/green-cover-loss.svg",
        caption: "Project visual placeholder — replace with real dashboard screenshot.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Green Cover Loss focuses on quantifying and visualizing vegetation change using satellite imagery and spatial analysis concepts. This project detail entry is structured as an editable template — replace overview metrics, datasets, and links in `src/data/projects.ts` once your repository is finalized.",
    problemStatement:
      "Rapid urban expansion and deforestation are often difficult to detect early at the local level. Stakeholders need an accessible visual interface that compares historical and current vegetation indices to highlight areas experiencing rapid green cover decline.",
    proposedSolution:
      "Build a web-based monitoring workflow that processes multi-temporal imagery, computes vegetation change regions, and surfaces clear visual summaries alongside area-level insights.",
    features: [
      "Placeholder: Before/after region comparison interface",
      "Placeholder: Vegetation change classification and hotspot summary",
      "Placeholder: Searchable regional filter and downloadable summary report",
      "Placeholder: Clean responsive dashboard built for presentations and hackathons",
    ],
    architecture: {
      summary:
        "Layered pipeline separating imagery ingestion, Python analysis logic, and an interactive web frontend.",
      layers: [
        { name: "Data Ingestion", detail: "Satellite/raster imagery inputs and regional boundaries" },
        { name: "Analysis Engine", detail: "Python preprocessing and vegetation-index delta calculation" },
        { name: "API Layer", detail: "REST endpoints serving processed summaries and map metadata" },
        { name: "Web Interface", detail: "Responsive visualization dashboard built with React / Next.js" },
      ],
    },
    readme: `# Green Cover Loss\n\n> Placeholder README — replace with your actual repository README content.\n\n## Overview\nMonitor and visualize changes in regional vegetation and green cover over time.\n\n## Planned / Core Stack\n- Python for data analysis\n- Next.js & Tailwind CSS for the web interface\n- REST APIs for serving processed regional summaries\n\n## Links\n- GitHub Repository: *Add your GitHub URL in \`src/data/projects.ts\`*\n- Live Deployment: *Add your Vercel/live URL in \`src/data/projects.ts\`*`,
  },
  {
    slug: "artisan-connect",
    title: "ArtisanConnect",
    shortDescription:
      "Full-stack digital marketplace concept connecting local artisans and traditional craftspeople directly with buyers.",
    category: "Full Stack",
    status: "Placeholder",
    featured: true,
    year: "2026",
    role: "Full-Stack Developer · Replace with exact role",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase"],
    thumbnail: "/images/projects/artisan-connect.svg",
    gallery: [
      {
        src: "/images/projects/artisan-connect.svg",
        caption: "Marketplace concept preview — replace with real product listing screenshots.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "ArtisanConnect aims to empower local artisans with an accessible online storefront where they can showcase handcrafted goods, share their craft stories, and reach customers without excessive middleman barriers.",
    problemStatement:
      "Many skilled regional artisans rely on seasonal exhibitions or intermediaries, limiting their visibility, pricing fairness, and access to broader digital markets.",
    proposedSolution:
      "Design a clean, mobile-first web platform with dedicated artisan profiles, searchable product catalogs, category filtering, and streamlined inquiry/order workflows.",
    features: [
      "Placeholder: Artisan profile pages highlighting craft heritage",
      "Placeholder: Filterable product catalog by craft category and region",
      "Placeholder: Responsive storefront optimized for mobile shoppers",
      "Placeholder: Backend CRUD workflows for listings and user management",
    ],
    architecture: {
      summary:
        "Modern full-stack web architecture with component-driven UI, validated API routes, and relational storage.",
      layers: [
        { name: "Frontend", detail: "Next.js App Router with Tailwind CSS and accessible cards" },
        { name: "API / Backend", detail: "Node.js / Route Handlers for catalog, auth, and inquiries" },
        { name: "Database & Storage", detail: "Supabase Postgres and asset storage (or your chosen DB)" },
        { name: "Deployment", detail: "Vercel with environment-based configuration" },
      ],
    },
    readme: `# ArtisanConnect\n\n> Placeholder README — update with your finalized project documentation.\n\n## Vision\nBridge traditional artisans and modern digital buyers through a clean, storytelling-first marketplace.\n\n## Key Modules\n- Artisan discovery and profiles\n- Searchable handicraft catalog\n- Order/inquiry workflow\n\n## Setup\nAdd repository clone and environment setup instructions here once published.`,
  },
  {
    slug: "scam-shield",
    title: "ScamShield",
    shortDescription:
      "AI-assisted digital safety tool designed to help users identify suspicious messages, phishing URLs, and potential online scams.",
    category: "Cybersecurity & Civic",
    status: "Placeholder",
    featured: true,
    year: "2026",
    role: "Developer · Replace with exact role",
    technologies: ["Python", "JavaScript", "React", "APIs"],
    thumbnail: "/images/projects/scam-shield.svg",
    gallery: [
      {
        src: "/images/projects/scam-shield.svg",
        caption: "Risk analysis interface placeholder — replace with real app screenshots.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "ScamShield is designed to make everyday scam detection simple and understandable for students, families, and non-technical users by analyzing suspicious text patterns and warning indicators.",
    problemStatement:
      "Phishing links, fake job offers, UPI scams, and urgent social-engineering messages are increasingly convincing and hard for everyday users to evaluate quickly.",
    proposedSolution:
      "Provide a fast checking interface that evaluates pasted messages or links against heuristic checks and classification models, returning clear risk explanations and safe next steps.",
    features: [
      "Placeholder: Message and URL suspicious-pattern checker",
      "Placeholder: Human-readable risk breakdown and safety tips",
      "Placeholder: Clean, distraction-free mobile-ready interface",
      "Placeholder: API-ready architecture for integrating external threat feeds",
    ],
    architecture: {
      summary:
        "Decoupled analyzer API supporting both rule-based safety checks and ML/NLP scoring models.",
      layers: [
        { name: "Input UI", detail: "Responsive web form for submitting text snippets or URLs" },
        { name: "Analyzer API", detail: "Validation, rate limiting, and orchestration endpoints" },
        { name: "Detection Engine", detail: "Heuristic rules combined with Python classification logic" },
        { name: "Guidance Layer", detail: "Clear risk tiering and user safety recommendations" },
      ],
    },
    readme: `# ScamShield\n\n> Placeholder README — replace with your actual implementation details.\n\n## Purpose\nHelp users verify suspicious messages and links with clear, actionable safety feedback.\n\n## Architecture\nClient UI -> Validation API -> Heuristic/AI Risk Analyzer -> Explanation Card`,
  },
  {
    slug: "esp32-drone",
    title: "ESP32 Drone",
    shortDescription:
      "Compact Wi-Fi-enabled quadcopter prototype built around the ESP32 microcontroller for embedded flight control experimentation.",
    category: "Robotics",
    status: "Placeholder",
    featured: true,
    year: "2026",
    role: "Embedded & Hardware Builder · Replace with exact role",
    technologies: ["ESP32", "C++", "Arduino"],
    thumbnail: "/images/projects/esp32-drone.svg",
    gallery: [
      {
        src: "/images/projects/esp32-drone.svg",
        caption: "ESP32 drone block preview — replace with hardware build photos.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "The ESP32 Drone project explores lightweight microcontroller-based flight control, wireless command links, and sensor stabilization using off-the-shelf embedded hardware.",
    problemStatement:
      "Commercial flight controllers often abstract away low-level control loops and wireless telemetry, making it harder for engineering students to learn PID tuning and embedded motor control hands-on.",
    proposedSolution:
      "Assemble and program an ESP32-based prototype combining IMU feedback, PWM motor control, and Wi-Fi control telemetry for educational testing and iterative tuning.",
    features: [
      "Placeholder: ESP32-based wireless control interface",
      "Placeholder: IMU sensor reading for orientation stabilization",
      "Placeholder: PWM motor driver control loop",
      "Placeholder: Modular hardware layout for safe bench testing",
    ],
    architecture: {
      summary:
        "Embedded real-time control loop running on the ESP32 paired with a wireless operator controller.",
      layers: [
        { name: "Control Input", detail: "Wi-Fi command packets (mobile/web controller)" },
        { name: "Microcontroller", detail: "ESP32 executing sensor fusion and control logic" },
        { name: "Sensors", detail: "IMU accelerometer/gyroscope module for attitude feedback" },
        { name: "Actuation", detail: "Motor drivers/ESCs and brushless or coreless motors" },
      ],
    },
    readme: `# ESP32 Drone\n\n> Placeholder README — add your exact wiring diagram, BOM, and flight-tuning notes.\n\n## Hardware\n- ESP32 development board\n- IMU sensor module (specify model)\n- Frame, motors, drivers & battery (specify exact specs)\n\n## Firmware\nWritten in C++ / Arduino IDE. Always follow propeller safety checks during testing.`,
  },
  {
    slug: "iot-wifi-attendance-system",
    title: "IoT Wi-Fi Attendance System",
    shortDescription:
      "Smart Wi-Fi-based attendance system built with ESP8266 and real-time logging (documented in ATS resume alongside ESP32-CAM prototype).",
    category: "IoT & Embedded",
    status: "Completed",
    featured: true,
    year: "2026",
    role: "IoT & Software Developer",
    technologies: ["ESP8266", "ESP32-CAM", "Python", "C++", "APIs"],
    thumbnail: "/images/projects/iot-wifi-attendance.svg",
    gallery: [
      {
        src: "/images/projects/iot-wifi-attendance.svg",
        caption: "System diagram placeholder — add hardware setup & dashboard photos.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Listed in my ATS resume as ESP8266 Smart Attendance and Face Recognition Door Lock: a Wi-Fi attendance prototype providing real-time logging alongside a face-recognition access control prototype using ESP32-CAM and Python.",
    problemStatement:
      "Manual paper attendance sheets are slow, prone to proxy entries, and require tedious manual aggregation at the end of each semester.",
    proposedSolution:
      "Use Wi-Fi-connected ESP8266 hardware to automate real-time attendance logging and pair it with an ESP32-CAM + Python access control prototype for identity verification experiments.",
    features: [
      "Real-time Wi-Fi attendance logging workflow using ESP8266",
      "Companion ESP32-CAM and Python face-recognition access prototype",
      "Structured timestamped records for easy verification",
      "Low-cost microcontroller design suitable for classroom demos",
    ],
    architecture: {
      summary:
        "Connected edge microcontroller nodes transmitting attendance logs over Wi-Fi to a backend/Python service.",
      layers: [
        { name: "Edge Device", detail: "ESP8266 Wi-Fi module & ESP32-CAM prototype" },
        { name: "Transport", detail: "Local Wi-Fi HTTP/API requests" },
        { name: "Processing", detail: "Python logic for logging & face-recognition prototyping" },
        { name: "Records", detail: "Timestamped attendance log output" },
      ],
    },
    readme: `# IoT Wi-Fi Attendance System\n\nBased on the verified project entry in Tejaswini Rakhunde's resume.\n\n## Components\n- ESP8266 for Wi-Fi attendance logging\n- ESP32-CAM & Python for face-recognition access control prototype\n\n## Links\nAdd your GitHub repository link and demo video link in \`src/data/projects.ts\`.`,
  },
  {
    slug: "automatic-irrigation-system",
    title: "Automatic Irrigation System",
    shortDescription:
      "Sensor-driven smart watering prototype that automates irrigation based on soil moisture thresholds.",
    category: "IoT & Embedded",
    status: "Completed",
    featured: false,
    year: "2025",
    role: "Embedded Systems Developer",
    technologies: ["Arduino", "ESP8266", "C++"],
    thumbnail: "/images/projects/automatic-irrigation.svg",
    gallery: [
      {
        src: "/images/projects/automatic-irrigation.svg",
        caption: "Automatic irrigation overview — replace with circuit and field photos.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "An automated irrigation prototype designed to conserve water by triggering pump operation only when measured soil moisture falls below a calibrated threshold.",
    problemStatement:
      "Manual irrigation often leads to overwatering, wasted freshwater, and inconsistent moisture levels for plants and small plots.",
    proposedSolution:
      "Continuously sample soil moisture with an embedded controller and toggle a relay-controlled water pump automatically whenever dry conditions are detected.",
    features: [
      "Automated moisture-threshold sensing loop",
      "Relay-switched pump actuation for hands-free watering",
      "Low-power, student-friendly Arduino/microcontroller hardware",
      "Easily extensible for Wi-Fi dashboard monitoring",
    ],
    architecture: {
      summary:
        "Closed-loop embedded control linking analog moisture sensors to relay-driven pump actuation.",
      layers: [
        { name: "Sensing", detail: "Soil moisture sensor sampling analog soil dryness" },
        { name: "Controller", detail: "Microcontroller comparing readings against set threshold" },
        { name: "Switching", detail: "Relay module isolating control logic from pump load" },
        { name: "Actuation", detail: "Water pump delivering irrigation when triggered" },
      ],
    },
    readme: `# Automatic Irrigation System\n\n> Replace with exact pinout, calibration thresholds, and component list.\n\n## Core Workflow\n1. Read soil moisture sensor value\n2. Compare with wet/dry threshold\n3. Trigger relay & pump when dry; shut off when sufficient moisture returns`,
  },
  {
    slug: "line-follower-robot",
    title: "Line Follower Robot",
    shortDescription:
      "Autonomous wheeled robot that tracks and follows high-contrast floor paths using infrared (IR) sensor feedback.",
    category: "Robotics",
    status: "Completed",
    featured: false,
    year: "2024",
    role: "Robotics Builder",
    technologies: ["Arduino", "C", "C++"],
    thumbnail: "/images/projects/line-follower-robot.svg",
    gallery: [
      {
        src: "/images/projects/line-follower-robot.svg",
        caption: "Line follower robot visual — replace with build photos/video frame.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "An autonomous mobile robot built to detect and follow a designated line path reliably through continuous IR sensor feedback and differential motor steering.",
    problemStatement:
      "Foundational autonomous navigation requires reliable low-level sensor reading, decision logic, and responsive motor speed adjustment without external remote control.",
    proposedSolution:
      "Mount an IR sensor array facing the surface, interpret reflectance transitions on an Arduino controller, and steer left/right motors proportionally to keep the chassis aligned.",
    features: [
      "Autonomous high-contrast path tracking",
      "Real-time IR sensor reflectance reading",
      "Differential drive turning via motor driver module",
      "Robust chassis suited for college robotics demonstrations",
    ],
    architecture: {
      summary:
        "Fast sense-decide-act embedded loop running directly on the onboard microcontroller.",
      layers: [
        { name: "Sensors", detail: "IR emitter/receiver array detecting line edges" },
        { name: "Logic", detail: "Arduino firmware mapping sensor states to steering commands" },
        { name: "Driver", detail: "H-bridge motor driver managing wheel direction and speed" },
        { name: "Chassis", detail: "Two-wheel differential drive + caster wheel assembly" },
      ],
    },
    readme: `# Line Follower Robot\n\nAdd your exact Arduino sketch, IR pin mapping, and track demo link in \`src/data/projects.ts\`.`,
  },
  {
    slug: "object-follower-robot",
    title: "Object Follower Robot",
    shortDescription:
      "Autonomous robot that detects nearby targets and adjusts movement to maintain a safe following distance.",
    category: "Robotics",
    status: "Completed",
    featured: false,
    year: "2024",
    role: "Robotics Builder",
    technologies: ["Arduino", "C", "C++"],
    thumbnail: "/images/projects/object-follower-robot.svg",
    gallery: [
      {
        src: "/images/projects/object-follower-robot.svg",
        caption: "Object follower robot visual — replace with real prototype photos.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "A reactive autonomous robotics build that tracks moving objects directly ahead using distance/proximity sensors and adjusts drive direction to follow them smoothly.",
    problemStatement:
      "Demonstrating human- or target-following behavior requires combining real-time proximity estimation with threshold logic so the robot tracks smoothly without colliding.",
    proposedSolution:
      "Pair ultrasonic/IR distance sensors with Arduino control logic to drive forward, pause within a safe deadband, or pivot toward detected nearby targets.",
    features: [
      "Real-time proximity sensing for target tracking",
      "Safe distance deadband to avoid collisions",
      "Smooth directional correction via differential motor control",
      "Compact hardware prototype built during early robotics learning",
    ],
    architecture: {
      summary:
        "Embedded proximity feedback loop translating measured distance and side-sensor states into wheel commands.",
      layers: [
        { name: "Distance Sensing", detail: "Ultrasonic / IR sensor modules measuring target range" },
        { name: "Controller", detail: "Arduino evaluating safe-follow thresholds" },
        { name: "Motor Driver", detail: "Dual H-bridge driver controlling DC gear motors" },
        { name: "Mobility", detail: "Battery-powered autonomous wheeled chassis" },
      ],
    },
    readme: `# Object Follower Robot\n\nUpdate this section with your sensor models, threshold constants, and GitHub link once uploaded.`,
  },
  {
    slug: "civic-watch",
    title: "CivicWatch — Civic Issue Reporting Platform",
    shortDescription:
      "Web platform documented in my ATS resume for reporting civic issues with status tracking and ward-level monitoring.",
    category: "Cybersecurity & Civic",
    status: "Completed",
    featured: false,
    year: "2026",
    role: "Web Developer",
    technologies: ["HTML", "CSS", "JavaScript", "APIs"],
    thumbnail: "/images/projects/civic-watch.svg",
    gallery: [
      {
        src: "/images/projects/civic-watch.svg",
        caption: "CivicWatch placeholder preview — replace with live screenshots.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Documented in Tejaswini's ATS resume: CivicWatch is a web platform built with HTML, CSS, JavaScript, and Firebase for reporting civic issues with status tracking and ward-level monitoring.",
    problemStatement:
      "Citizens often lack a transparent, centralized way to report local civic issues and track resolution progress across municipal wards.",
    proposedSolution:
      "Provide a structured reporting workflow backed by cloud storage/database tracking so reports can be logged, categorized, and monitored by ward status.",
    features: [
      "Civic issue reporting form with status tracking",
      "Ward-level issue categorization and monitoring view",
      "Cloud database persistence (Firebase, per resume)",
      "Responsive interface built with vanilla web technologies",
    ],
    architecture: {
      summary:
        "Lightweight web client communicating directly with cloud database and authentication services.",
      layers: [
        { name: "Client UI", detail: "HTML5, CSS3, and ES6+ JavaScript interface" },
        { name: "Backend Services", detail: "Firebase persistence and status updates" },
        { name: "Monitoring View", detail: "Ward-level filtering and issue state display" },
      ],
    },
    readme: `# CivicWatch\n\nAdd your GitHub repo and live demo link in \`src/data/projects.ts\` when ready.`,
  },
  {
    slug: "bol-sakhi",
    title: "Bol Sakhi — Women Safety Android App",
    shortDescription:
      "Android app documented in my ATS resume sending voice-triggered SOS alerts with live location to trusted contacts.",
    category: "Mobile",
    status: "Completed",
    featured: false,
    year: "2026",
    role: "Android Developer",
    technologies: ["APIs", "Python"],
    thumbnail: "/images/projects/bol-sakhi.svg",
    gallery: [
      {
        src: "/images/projects/bol-sakhi.svg",
        caption: "Bol Sakhi visual placeholder — replace with Android app screenshots.",
      },
    ],
    githubUrl: null,
    liveUrl: null,
    isPlaceholderLinks: true,
    overview:
      "Documented in Tejaswini's ATS resume: Bol Sakhi is a women's safety Android application built with Kotlin and Jetpack Compose that sends voice-triggered SOS alerts with live location to trusted contacts.",
    problemStatement:
      "In emergency situations, manually unlocking a phone and navigating multiple menus to call for help can be difficult or unsafe.",
    proposedSolution:
      "Enable voice-triggered SOS workflows that rapidly dispatch live location alerts to pre-configured trusted contacts from an intuitive mobile interface.",
    features: [
      "Voice-triggered SOS alert flow (built with Kotlin & Jetpack Compose)",
      "Live location sharing with trusted contacts",
      "Accessible, rapid-response Android UI",
      "Focused on practical personal safety use cases",
    ],
    architecture: {
      summary:
        "Native Android architecture pairing voice trigger detection with device location and messaging alerts.",
      layers: [
        { name: "Android UI", detail: "Kotlin + Jetpack Compose screens for contacts & SOS" },
        { name: "Trigger Layer", detail: "Voice-activated SOS intent detection" },
        { name: "Location & Dispatch", detail: "Live coordinates sent to trusted contacts" },
      ],
    },
    readme: `# Bol Sakhi\n\nBuilt with Kotlin & Jetpack Compose (listed on resume). Add APK/demo/GitHub links in \`src/data/projects.ts\`.`,
  },
];

export const projectCategories = [
  "All",
  "Full Stack",
  "AI / ML",
  "IoT & Embedded",
  "Robotics",
  "Cybersecurity & Civic",
  "Mobile",
] as const;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
