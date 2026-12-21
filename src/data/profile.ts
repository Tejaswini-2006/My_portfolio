import type { ProfileData } from "@/types/portfolio";

export const profile: ProfileData = {
  name: "Tejaswini Rakhunde",
  fullName: "Tejaswini Vitthal Rakhunde",
  role: "IT Engineering Student & Full-Stack / IoT Developer",
  tagline:
    "Building full-stack web platforms, AI-assisted tools, and connected hardware prototypes.",
  shortBio:
    "Third Year Information Technology Engineering (TEIT) student at NMIET, Savitribai Phule Pune University (SPPU). Passionate about Full Stack Development, Artificial Intelligence, IoT, Robotics, Embedded Systems, and practical software engineering.",
  longBio: [
    "I am a Third Year Information Technology Engineering student at Nutan Maharashtra Institute of Engineering and Technology (NMIET), Pune, affiliated with Savitribai Phule Pune University (SPPU). My engineering curiosity sits at the intersection of modern web software, applied AI, and embedded hardware.",
    "Across hackathons, internships, and coursework, I have built web applications with HTML, CSS, JavaScript, React, Node.js, and PHP, explored machine learning and agentic AI workflows in Python, and prototyped connected IoT and robotics systems using Arduino, ESP32, ESP8266, and Raspberry Pi.",
    "Beyond writing code, I actively participate in technical communities and student leadership — serving as Campus Mantri for GeeksforGeeks (July–December 2026) and taking on coordinator and logistics responsibilities within SAIT (Student Association of Information Technology) and campus technical events.",
  ],
  education: {
    degree: "Bachelor of Engineering (B.E.)",
    branch: "Information Technology",
    yearLabel: "Third Year (TEIT)",
    college: "Nutan Maharashtra Institute of Engineering and Technology (NMIET), Pune",
    university: "Savitribai Phule Pune University (SPPU)",
    expectedGraduation: "Expected 2028",
    history: [
      {
        level: "B.E. in Information Technology (TEIT)",
        institution: "NMIET, Pune — Savitribai Phule Pune University (SPPU)",
        location: "Pune, Maharashtra",
        year: "Expected 2028",
        note: "Currently in Third Year",
      },
      {
        level: "Higher Secondary Certificate (HSC)",
        institution: "Alphores Swarnleela International School",
        location: "Wani, Maharashtra",
        year: "2024",
      },
      {
        level: "Secondary School Certificate (SSC)",
        institution: "Sushganga Public School",
        location: "Wani, Maharashtra",
        year: "2022",
      },
    ],
  },
  location: "Maharashtra, India",
  interests: [
    "Full Stack Development",
    "Artificial Intelligence",
    "Internet of Things (IoT)",
    "Robotics",
    "Embedded Systems",
    "Software Development",
  ],
  goals: [
    "Ship reliable, accessible full-stack web products with clean architecture and strong security fundamentals.",
    "Deepen expertise in applied AI/ML and real-world software systems through internships and collaborative engineering.",
    "Bridge cloud software with physical computing using ESP32, ESP8266, Arduino, and Raspberry Pi.",
    "Continue participating in national hackathons, open-source projects, and developer communities.",
  ],
  leadership: [
    {
      role: "Campus Mantri",
      organization: "GeeksforGeeks",
      period: "Jul 2026 – Dec 2026",
    },
    {
      role: "Coordinator Member & Logistics Head",
      organization: "SAIT (Student Association of Information Technology)",
    },
    {
      role: "Student Member",
      organization: "ISTE (Indian Society for Technical Education)",
      period: "Sep 2025 – Sep 2028",
    },
    {
      role: "Event Anchor & Magazine Contributor",
      organization: "IT Department, NMIET",
    },
    {
      role: "Volunteer",
      organization: "Green Club (in collaboration with UNICEF & Municipal Council)",
    },
  ],
  availability: "Open to internships, collaborative projects & hackathons",
  // Note: Resume lists `tejawinirakhunde06@gmail.com`; please verify spelling before deploying.
  email: "tejawinirakhunde06@gmail.com",
  // Phone intentionally omitted from public card for privacy — add here if you wish to display it.
  phone: undefined,
  githubUrl: "https://github.com/Tejaswini-2006",
  linkedinUrl: "https://www.linkedin.com/in/tejaswini-rakhunde-587a8933b",
  resumeUrl: "/documents/resume/Tejaswini_Rakhunde_ATS_Resume.pdf",
  avatarUrl: "/images/profile/hero-portrait.jpeg",
  aboutPhotoUrl: "/images/profile/professional-portrait.jpeg",
  photoGallery: [
    {
      src: "/images/profile/hero-portrait.jpeg",
      alt: "Tejaswini Rakhunde portrait in warm architectural daylight",
      caption: "Campus Portrait",
    },
    {
      src: "/images/profile/professional-portrait.jpeg",
      alt: "Tejaswini Rakhunde in formal black blazer",
      caption: "Professional Profile",
    },
    {
      src: "/images/profile/casual-portrait.jpeg",
      alt: "Tejaswini Rakhunde portrait in smart-casual attire",
      caption: "Snapshot · Maharashtra, India",
    },
  ],
  highlights: [
    {
      label: "Education",
      value: "TEIT '28",
      detail: "B.E. IT · SPPU (NMIET, Pune)",
    },
    {
      label: "PromptWars × Kotlin UG",
      value: "5th Rank",
      detail: "Score 96.93 (Pune)",
    },
    {
      label: "Hackathons & Events",
      value: "15+",
      detail: "Verified entries in private vault",
    },
    {
      label: "Core Domains",
      value: "Web · AI · IoT",
      detail: "Full-stack & embedded builds",
    },
  ],
};
