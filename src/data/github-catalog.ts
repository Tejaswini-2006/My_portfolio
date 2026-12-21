import type { CompactProjectItem } from "@/types/portfolio";

/**
 * Remaining GitHub repositories from `https://github.com/Tejaswini-2006`
 * inspected directly from local `GitHub-Projects/` clones.
 * Separated into `other` (complete/functional apps & sites) and
 * `experimental` (prototypes, client-side demos, or research repos).
 */
export const compactProjects: CompactProjectItem[] = [
  // OTHER PROJECTS (20 repositories)
  {
    id: "cognetix-job-portal",
    repoName: "Cognetix_JobPortalSystem",
    title: "CareerConnect — Job Portal System",
    description:
      "Full-stack job portal developed during the Cognetix Technology internship featuring job listings, role workflows, and REST APIs.",
    category: "Full Stack Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/Tejaswini-2006/Cognetix_JobPortalSystem",
  },
  {
    id: "cognetix-ecommerce",
    repoName: "Cognetix_ECommerceStore",
    title: "ShopSphere — E-Commerce Store",
    description:
      "Full-stack e-commerce web app with product catalog, cart management, checkout flow, and Express/MongoDB backend.",
    category: "Full Stack Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/Tejaswini-2006/Cognetix_ECommerceStore",
  },
  {
    id: "cognetix-blog",
    repoName: "Cognetix_BlogManagementSystem",
    title: "Chronicle — Blog Management System",
    description:
      "Full-stack blogging platform for writing, organizing, and managing technical articles with authenticated backend endpoints.",
    category: "Full Stack Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/Tejaswini-2006/Cognetix_BlogManagementSystem",
  },
  {
    id: "cognetix-notes",
    repoName: "Cognetix_NotesApp",
    title: "NoteNest — Notes Management App",
    description:
      "Full-stack notes management application built as Cognetix Internship Task 6 with secure authentication and CRUD APIs.",
    category: "Full Stack Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/Tejaswini-2006/Cognetix_NotesApp",
  },
  {
    id: "cognetix-recipes",
    repoName: "Cognetix_RecipeSharingPlatform",
    title: "RecipeHub — Recipe Sharing Platform",
    description:
      "Full-stack recipe discovery and sharing platform created during the Cognetix Technology Full Stack Developer Internship.",
    category: "Full Stack Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["React", "Node.js", "Express", "CSS"],
    githubUrl: "https://github.com/Tejaswini-2006/Cognetix_RecipeSharingPlatform",
  },
  {
    id: "cognetix-landing",
    repoName: "Cognetix_ProductLandingPage",
    title: "ECOVIBE — Eco-Friendly Landing Page",
    description:
      "Responsive eco-friendly lifestyle product landing page built with semantic HTML, CSS, and JavaScript (Cognetix Task 3).",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Tejaswini-2006/Cognetix_ProductLandingPage",
    liveUrl: "https://tejaswini-2006.github.io/Cognetix_ProductLandingPage/",
  },
  {
    id: "cognetix-expense",
    repoName: "Cognetix_ExpenseTracker",
    title: "Expense Tracker",
    description:
      "Personal expense tracking web app developed as Project 2 of the Cognetix Technology internship using HTML, CSS, and JS.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Tejaswini-2006/Cognetix_ExpenseTracker",
  },
  {
    id: "cognetix-weather",
    repoName: "Cognetix_WeatherApp",
    title: "Weather App",
    description:
      "Responsive real-time OpenWeather API client dashboard built with HTML5, CSS3, and vanilla JavaScript.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS", "JavaScript", "APIs"],
    githubUrl: "https://github.com/Tejaswini-2006/Cognetix_WeatherApp",
  },
  {
    id: "wanderlust-weaver",
    repoName: "wanderlust-weaver",
    title: "Wanderlust Weaver",
    description:
      "Responsive travel discovery and smart itinerary booking web application built with React, TypeScript, Tailwind CSS, and Vite.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Tejaswini-2006/wanderlust-weaver",
  },
  {
    id: "wanderlust-gateway",
    repoName: "wanderlust-gateway",
    title: "Wanderlust Gateway",
    description:
      "Travel landing page and trip inquiry SPA showcasing global destinations with React 18, TypeScript, and Vite 5.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/Tejaswini-2006/wanderlust-gateway",
  },
  {
    id: "local-job-connect",
    repoName: "Local-job-Connect-",
    title: "Local Job Connect",
    description:
      "Local employment portal built with PHP and MySQL connecting neighborhood job seekers with local employers.",
    category: "Full Stack Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["PHP", "MySQL", "CSS"],
    githubUrl: "https://github.com/Tejaswini-2006/Local-job-Connect-",
  },
  {
    id: "my-portfolio",
    repoName: "My_portfolio",
    title: "Developer Portfolio (This Site)",
    description:
      "Next.js App Router personal portfolio featuring projects, presentations, public certificates, and password-protected personal documents.",
    category: "Full Stack Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/Tejaswini-2006/My_portfolio",
  },
  {
    id: "guess-word-game",
    repoName: "Guess-Word-Game",
    title: "Guess Word Game",
    description:
      "Three-level letter guessing web game powered by Python and Flask with HTML templates.",
    category: "Python & Programming",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["Python", "Flask", "HTML"],
    githubUrl: "https://github.com/Tejaswini-2006/Guess-Word-Game",
  },
  {
    id: "snake-game",
    repoName: "Snake-Game",
    title: "Snake Game (HTML5 Canvas)",
    description:
      "Classic browser Snake game featuring custom sprite graphics and local high-score persistence.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Tejaswini-2006/Snake-Game",
  },
  {
    id: "qr-code",
    repoName: "QR-code",
    title: "Custom QR Code Generator",
    description:
      "Lightweight Python CLI utility for generating custom QR code images from text or URLs.",
    category: "Python & Programming",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["Python"],
    githubUrl: "https://github.com/Tejaswini-2006/QR-code",
  },
  {
    id: "rakhunde-furniture",
    repoName: "Rakhunde-Furniture",
    title: "Rakhunde Furniture (राखुंडे फर्निचर)",
    description:
      "Single-file bilingual (Marathi & English) business storefront website built for a local furniture store.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Tejaswini-2006/Rakhunde-Furniture",
  },
  {
    id: "rent-equipment",
    repoName: "Rent-Equipment",
    title: "Farm Equipment Rent",
    description:
      "Self-contained web interface for browsing and inquiring about agricultural equipment rentals.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS"],
    githubUrl: "https://github.com/Tejaswini-2006/Rent-Equipment",
  },
  {
    id: "worker",
    repoName: "worker",
    title: "farmer.com — Farm Worker Enrollment",
    description:
      "Self-contained enrollment and hiring web page helping connect agricultural workers with farms.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS"],
    githubUrl: "https://github.com/Tejaswini-2006/worker",
  },
  {
    id: "organic-fertilizer",
    repoName: "Organic-Fertilizer",
    title: "Organic Fertilizers Store",
    description:
      "Static storefront frontend showcasing organic fertilizer products using HTML5, CSS3, and JavaScript.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Tejaswini-2006/Organic-Fertilizer",
  },
  {
    id: "smart-agriculture",
    repoName: "Smart-agriculture",
    title: "FarmForward — Smart Agriculture",
    description:
      "Static informational website introducing smart farming practices and sustainable agriculture concepts.",
    category: "Web Development",
    tier: "other",
    statusLabel: "Completed",
    technologies: ["HTML", "CSS"],
    githubUrl: "https://github.com/Tejaswini-2006/Smart-agriculture",
  },

  // EXPERIMENTAL, PROTOTYPES & IN-PROGRESS (5 repositories)
  {
    id: "agrowaste-connect",
    repoName: "agrowaste-connect",
    title: "AgroWaste Connect",
    description:
      "Client-side agricultural crop waste marketplace demo built with React, TypeScript, and Radix UI (no live backend yet).",
    category: "Web Development",
    tier: "experimental",
    statusLabel: "Client Demo",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Radix UI"],
    githubUrl: "https://github.com/Tejaswini-2006/agrowaste-connect",
  },
  {
    id: "career-connect-hub",
    repoName: "career-connect-hub",
    title: "Career Connect Hub",
    description:
      "Client-side job portal and recruitment platform UI prototype built with React, TypeScript, and Radix UI.",
    category: "Web Development",
    tier: "experimental",
    statusLabel: "Client Demo",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Radix UI"],
    githubUrl: "https://github.com/Tejaswini-2006/career-connect-hub",
  },
  {
    id: "gal-tech-cyberthon",
    repoName: "Gal_tech-Cyberthon",
    title: "CivicWatch — Cyberthon Edition",
    description:
      "Early Cyberthon hackathon prototype exploring public civic issue transparency with HTML, CSS, and JS.",
    category: "Hackathons & Innovation",
    tier: "experimental",
    statusLabel: "Prototype",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Tejaswini-2006/Gal_tech-Cyberthon",
  },
  {
    id: "innovisionn",
    repoName: "InnoVisionn",
    title: "GamePlan — Loan & EMI Calculator",
    description:
      "Single-page financial planning prototype (GAMEPLAN.html) comparing loan offers and EMI schedules.",
    category: "Hackathons & Innovation",
    tier: "experimental",
    statusLabel: "Prototype",
    technologies: ["HTML", "CSS"],
    githubUrl: "https://github.com/Tejaswini-2006/InnoVisionn",
  },
  {
    id: "drishti-metro-hackathon",
    repoName: "Drishti-metro-hackathon",
    title: "Drishti Metro Hackathon",
    description:
      "Research and visual-asset repository containing the concept thumbnail and documentation PDF — no application source code yet.",
    category: "Hackathons & Innovation",
    tier: "experimental",
    statusLabel: "Research / Experimental",
    technologies: ["Research", "Design"],
    githubUrl: "https://github.com/Tejaswini-2006/Drishti-metro-hackathon",
  },
];
