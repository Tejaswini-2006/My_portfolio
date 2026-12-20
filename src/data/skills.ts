import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description:
      "Core languages used across coursework, problem-solving, embedded firmware, and full-stack projects.",
    icon: "code",
    skills: [
      { name: "Python", level: "Proficient", note: "ML, scripting & automation" },
      { name: "C", level: "Proficient", note: "Systems & embedded logic" },
      { name: "C++", level: "Intermediate", note: "DSA & microcontroller coding" },
      { name: "JavaScript", level: "Proficient", note: "ES6+ modern web logic" },
      { name: "TypeScript", level: "Intermediate", note: "Typed web applications" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Responsive, accessible user interfaces built with modern component architectures.",
    icon: "layout",
    skills: [
      { name: "HTML", level: "Core", note: "Semantic markup & accessibility" },
      { name: "CSS", level: "Core", note: "Responsive layouts & animations" },
      { name: "React", level: "Proficient", note: "Reusable UI & hooks" },
      { name: "Next.js", level: "Intermediate", note: "App Router & full-stack SSR" },
      { name: "Tailwind CSS", level: "Proficient", note: "Utility-first design systems" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    description:
      "Server-side APIs, structured data access, and secure authentication workflows.",
    icon: "server",
    skills: [
      { name: "Node.js", level: "Intermediate", note: "REST APIs & server tooling" },
      { name: "APIs", level: "Proficient", note: "REST design, CRUD & validation" },
      { name: "Supabase", level: "Exploring", note: "Auth, Postgres & private storage" },
    ],
  },
  {
    id: "hardware-iot",
    title: "Hardware & IoT",
    description:
      "Sensor integration, wireless telemetry, robotics control, and embedded prototyping.",
    icon: "cpu",
    skills: [
      { name: "Arduino", level: "Proficient", note: "Sensors, actuators & robotics" },
      { name: "ESP32", level: "Proficient", note: "Wi-Fi/BLE embedded projects" },
      { name: "ESP8266", level: "Proficient", note: "IoT logging & smart devices" },
      { name: "Raspberry Pi", level: "Intermediate", note: "Edge computing & Python IoT" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description:
      "Version control, collaborative workflows, and daily engineering environment.",
    icon: "wrench",
    skills: [
      { name: "Git", level: "Proficient", note: "Branching & history workflows" },
      { name: "GitHub", level: "Proficient", note: "Repositories & collaboration" },
      { name: "VS Code", level: "Core", note: "Primary development workspace" },
    ],
  },
];
