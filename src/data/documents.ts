import type { DocumentItem } from "@/types/portfolio";

export const documents: DocumentItem[] = [
  {
    id: "doc-resume-ats",
    title: "Tejaswini Rakhunde — ATS Resume",
    category: "Resume",
    description:
      "Current resume summarizing education, technical skills, projects, internships, and verified activities.",
    uploadDate: "2026-12-18",
    fileType: "pdf",
    mimeType: "application/pdf",
    publicUrl: "/documents/resume/Tejaswini_Rakhunde_ATS_Resume.pdf",
    protected: false,
  },
  {
    id: "academic-fy-result",
    title: "First Year Engineering Result (SPPU)",
    category: "Academic",
    description:
      "Official First Year B.E. Information Technology academic result document. Protected behind server-side password verification.",
    uploadDate: "2025-07-01",
    fileType: "pdf",
    mimeType: "application/pdf",
    storagePath: "documents/academic/first-year-result.pdf",
    protected: true,
    passwordHint: "Contact Tejaswini for academic record access",
  },
  {
    id: "academic-sem3-result",
    title: "Third Semester (SEIT) Marksheet",
    category: "Academic",
    description:
      "Semester III examination result record. Requires authorized password verification to preview or download.",
    uploadDate: "2026-01-01",
    fileType: "image",
    mimeType: "image/jpeg",
    storagePath: "documents/academic/third-sem-result.jpeg",
    protected: true,
    passwordHint: "Contact Tejaswini for academic record access",
  },
  {
    id: "academic-hsc-result",
    title: "HSC (Class XII) Examination Result",
    category: "Academic",
    description:
      "Higher Secondary Certificate result from Alphores Swarnleela International School, Wani (2024).",
    uploadDate: "2024-06-01",
    fileType: "image",
    mimeType: "image/jpeg",
    storagePath: "documents/academic/hsc-result.jpeg",
    protected: true,
    passwordHint: "Contact Tejaswini for academic record access",
  },
  {
    id: "report-placeholder",
    title: "Project Reports Folder (Ready for Upload)",
    category: "Project-Reports",
    description:
      "Placeholder entry for finalized project documentation PDFs (e.g., Green Cover Loss, ScamShield, ESP32 Drone). Add files to private-vault/documents/project-reports/ and register them in src/data/documents.ts.",
    uploadDate: "Placeholder",
    fileType: "pdf",
    mimeType: "application/pdf",
    protected: true,
    isPlaceholder: true,
  },
  {
    id: "research-placeholder",
    title: "Research Papers Folder (Ready for Upload)",
    category: "Research-Papers",
    description:
      "Placeholder entry for technical papers, literature reviews, or preprints. Add files to private-vault/documents/research-papers/ and update src/data/documents.ts.",
    uploadDate: "Placeholder",
    fileType: "pdf",
    mimeType: "application/pdf",
    protected: true,
    isPlaceholder: true,
  },
  {
    id: "presentations-placeholder",
    title: "Presentations & Pitch Decks (Moved to /presentations)",
    category: "Presentations",
    description:
      "All curated hackathon pitch decks, project presentations, and seminar PDFs/PPTXs are live on the dedicated Presentations page with inline preview and download.",
    uploadDate: "2026-12-20",
    fileType: "pptx",
    mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    protected: false,
    isPlaceholder: true,
  },
  {
    id: "other-placeholder",
    title: "Additional Documents (Ready for Upload)",
    category: "Other",
    description:
      "Placeholder entry for miscellaneous supporting documents. Note: sensitive government IDs are intentionally excluded from this web portfolio.",
    uploadDate: "Placeholder",
    fileType: "pdf",
    mimeType: "application/pdf",
    protected: true,
    isPlaceholder: true,
  },
];

export const documentCategories: { id: "All" | DocumentItem["category"]; label: string; description: string }[] = [
  { id: "All", label: "All Documents", description: "Browse all public and protected records" },
  { id: "Resume", label: "Resume", description: "Publicly downloadable CV and ATS resume" },
  { id: "Academic", label: "Academic", description: "Password-protected university & board results" },
  { id: "Project-Reports", label: "Project Reports", description: "Technical project reports & documentation" },
  { id: "Research-Papers", label: "Research Papers", description: "Papers, surveys & technical studies" },
  { id: "Presentations", label: "Presentations", description: "Hackathon pitch decks & seminar slides" },
  { id: "Other", label: "Other", description: "Additional authorized documents" },
];
