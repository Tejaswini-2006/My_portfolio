export interface ProfileData {
  name: string;
  fullName: string;
  role: string;
  tagline: string;
  shortBio: string;
  longBio: string[];
  education: {
    degree: string;
    branch: string;
    yearLabel: string;
    college: string;
    university: string;
    expectedGraduation: string;
    history: {
      level: string;
      institution: string;
      location: string;
      year: string;
      note?: string;
    }[];
  };
  location: string;
  interests: string[];
  goals: string[];
  leadership: {
    role: string;
    organization: string;
    period?: string;
  }[];
  availability: string;
  email: string;
  phone?: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  avatarUrl: string;
  aboutPhotoUrl: string;
  photoGallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "code" | "layout" | "server" | "cpu" | "wrench" | "sparkles";
  skills: {
    name: string;
    level: "Core" | "Proficient" | "Intermediate" | "Exploring";
    note?: string;
  }[];
}

export type ProjectCategory =
  | "AI & Machine Learning"
  | "Full Stack Development"
  | "Web Development"
  | "IoT & Embedded Systems"
  | "Robotics"
  | "Hackathons & Innovation"
  | "Python & Programming";

export interface ProjectItem {
  slug: string;
  title: string;
  repoName?: string;
  shortDescription: string;
  category: ProjectCategory;
  status: "Completed" | "Prototype" | "In Progress" | "Hardware Build";
  featured: boolean;
  year: string;
  role: string;
  technologies: string[];
  thumbnail: string;
  gallery: {
    src: string;
    caption: string;
  }[];
  githubUrl: string | null;
  liveUrl: string | null;
  isPlaceholderLinks: boolean;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  features: string[];
  contribution?: string;
  challenges?: string[];
  learningOutcomes?: string[];
  architecture: {
    summary: string;
    layers: {
      name: string;
      detail: string;
    }[];
  };
  readme: string;
}

export interface CompactProjectItem {
  id: string;
  repoName: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tier: "other" | "experimental";
  statusLabel: "Completed" | "Client Demo" | "Prototype" | "In Progress" | "Research / Experimental";
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

export type CertificateCategory =
  | "hackathons"
  | "internships"
  | "workshops"
  | "courses"
  | "technical-events"
  | "achievements"
  | "academic-achievements";

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  eventName: string;
  date: string;
  year: number;
  category: CertificateCategory;
  subFolder?: string;
  achievementType:
    | "Participation"
    | "Shortlisted"
    | "Completion"
    | "Appreciation"
    | "Recommendation"
    | "Internship"
    | "Membership"
    | "Offer Letter"
    | "Training"
    | "Media Feature";
  shortDescription: string;
  credentialId?: string;
  verificationUrl?: string;
  fileType: "pdf" | "image";
  mimeType: string;
  publicUrl: string;
}

export type DocumentCategory =
  | "Resume"
  | "Academic"
  | "Project-Reports"
  | "Research-Papers"
  | "Presentations"
  | "Other";

export interface DocumentItem {
  id: string;
  title: string;
  category: DocumentCategory;
  description: string;
  uploadDate: string;
  fileType: "pdf" | "image" | "docx" | "pptx";
  mimeType: string;
  publicUrl?: string;
  storagePath?: string;
  protected: boolean;
  isPlaceholder?: boolean;
  passwordHint?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  year: number;
  category:
    | "Hackathon"
    | "Internship"
    | "Leadership"
    | "Certification"
    | "Event"
    | "Volunteering"
    | "Academic";
  description: string;
  badge?: string;
  certificateId?: string;
}

export type VaultMode = "supabase" | "local" | "unconfigured";

export type PresentationCategory =
  | "Hackathons"
  | "FinTech & Banking"
  | "AI & Social Impact"
  | "Cybersecurity & Safety"
  | "Civic Tech & GovTech"
  | "Academic & Specs";

export interface PresentationItem {
  id: string;
  title: string;
  topic: string;
  category: PresentationCategory;
  event?: string;
  team?: string;
  slideCount?: number;
  description: string;
  pdfUrl?: string;
  pptxUrl?: string;
  fileSizeLabel: string;
  sourceFiles: string[];
  needsReview?: boolean;
}
