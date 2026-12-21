# Tejaswini Rakhunde — Developer Portfolio

A modern, responsive, dark/light-mode developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React** — featuring a **server-side password-protected Certificate & Document Vault** ready for **Supabase Storage** private buckets and **Vercel** deployment.

## Features

- **Home / Hero**: Animated editorial hero with profile placeholder, Download Resume button, View Projects, Contact, social links, verified highlights strip, featured projects, skills snapshot, and vault preview.
- **About Me**: Education timeline (SPPU / NMIET TEIT, HSC, SSC), technical interests, development journey, goals, and campus leadership.
- **Technical Skills**: Categorized skills (Programming, Frontend, Backend & Data, Hardware & IoT, Tools) managed centrally.
- **Projects Showcase (`/projects` & `/projects/[slug]`)**: Indexes all **37 verified GitHub repositories** (12 Featured in depth with real screenshots, architecture layers, contribution, challenges & learning outcomes; 20 Compact; 5 Experimental/Prototypes) plus 5 hands-on IoT & robotics builds. Searchable and filterable by category and technology.
- **Presentations (`/presentations`)**: Dedicated catalog of hackathon pitch decks, project presentations, technical specifications, and academic seminar slides — featuring category filters, search, inline PDF preview modal, and direct PDF/PPTX downloads.
- **Public Certificates (`/certificates`)**: **42 publicly accessible certificates & recognition records** organized into 7 folders (`Hackathons`, `Internships`, `Workshops & Training`, `Courses`, `Technical Events`, `Achievements & Recognition`, `Academic Achievements`). Zero password required — instant hover previews, inline PDF/image viewer, and direct downloads.
- **Protected Personal Documents (`/documents`)**: Organized tabs (`Resume`, `Academic`, `Project-Reports`, `Research-Papers`, `Presentations`, `Other`). Resume is publicly viewable/downloadable; confidential academic marksheets remain strictly outside `public/` inside `private-vault/documents/` and require server-side `VAULT_PASSWORD` verification (`HttpOnly`, `SameSite=Strict`, `Secure` on HTTPS, rate-limited).
- **Achievements Timeline (`/achievements`)**: Vertical chronological timeline with category filters and deep links into protected certificates.
- **Contact Form (`/contact`)**: Client + server Zod validation, honeypot spam protection, rate limiting, and optional **Resend** email delivery.
- **SEO & UX**: Dark/Light toggle, custom 404 page, loading skeletons, OpenGraph metadata, `sitemap.xml`, `robots.txt`.

## Privacy & Security Notice

> **Important:**
> - Your original local folders `my document/`, `certificate/`, `Mypic/`, `ppt/`, and `GitHub-Projects/` are **gitignored** and excluded from version control so sensitive personal/government IDs and raw uncurated files are never pushed accidentally.
> - **Certificates are public** under `public/documents/certificates/` (no password required).
> - **Personal academic documents remain strictly protected** inside `private-vault/documents/` (outside `public/` and gitignored) — accessed only via `/api/vault/unlock` and `/api/vault/file/[id]`.
> - Curated profile photos live in `public/images/profile/` and curated presentations live in `public/documents/presentations/`.
> - Never hardcode `VAULT_PASSWORD` in source code. Always configure it in `.env.local` (local) or Vercel Environment Variables (production).
> - Please review the email address on your resume (`tejawinirakhunde06@gmail.com` vs `tejaswinirakhunde06@gmail.com`) in `src/data/profile.ts` before publishing.

## Architecture Diagram

```mermaid
flowchart TD
    Browser["Visitor Browser\n(Next.js 15 App Router, React 19,\nTailwind v4, Framer Motion)"] --> Pages["Public Pages\n(/, /about, /skills, /projects,\n/presentations, /achievements, /contact)"]
    Browser --> VaultUI["Protected Vault UI\n(/certificates, /documents)"]
    Pages --> ContactAPI["POST /api/contact\n(Zod + Honeypot + Throttle)"]
    ContactAPI --> Resend["Resend Email API\n(optional RESEND_API_KEY)"]
    VaultUI --> VaultAPI["/api/vault/*\n(status, unlock, lock, file/[id])"]
    VaultAPI --> Lib["src/lib/vault.ts\n(timingSafeEqual, HMAC HttpOnly Cookie,\nPath Traversal Guard)"]
    Lib --> Local["private-vault/ (Local Dev,\ngitignored)"]
    Lib --> Supa["Supabase Private Bucket\n(120s Signed URLs, Production)"]
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Validation**: Zod
- **Storage (Production Vault)**: Supabase Storage (private bucket + signed URLs)
- **Deployment**: Vercel

## Project Structure

```text
src/
  app/
    api/
      contact/route.ts        # Validated contact endpoint (+ optional Resend)
      vault/
        status/route.ts       # Vault mode & unlocked session IDs
        unlock/route.ts       # Server-side password check + HttpOnly cookie grant
        lock/route.ts         # Clears vault session cookie
        file/[id]/route.ts    # Streams private-vault/ OR 302 Supabase signed URL
    about/page.tsx
    achievements/page.tsx
    certificates/page.tsx
    contact/page.tsx
    documents/page.tsx
    presentations/page.tsx
    projects/
      page.tsx
      [slug]/page.tsx
    skills/page.tsx
    layout.tsx
    globals.css
    loading.tsx
    not-found.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    achievements/
    certificates/
    contact/
    documents/
    home/
    layout/
    projects/
    providers/
    ui/
    vault/
  data/                       # Centralized editable content
    achievements.ts
    certificates.ts
    documents.ts
    github-catalog.ts
    presentations.ts
    profile.ts
    projects.ts
    skills.ts
  lib/
    utils.ts
    vault.ts
  types/
    portfolio.ts
public/
  documents/
    presentations/            # Curated PDF/PPTX decks shown on /presentations
    resume/                   # Public ATS resume PDF
  images/
    profile/                  # Curated personal portraits (Hero, About, Gallery)
    projects/                 # Project thumbnails & screenshots
private-vault/                # GITIGNORED — never publicly served!
  certificates/
    hackathons/
      cyberthon/
      other-hackathons/
    internships/
    workshops/
    courses/
    technical-events/
    achievements/
  documents/
    academic/
    project-reports/
    research-papers/
    presentations/
    other/
scripts/
  generate-assets.mjs         # Regenerate SVG thumbnails/avatar placeholder
  sync-to-supabase.mjs        # Upload private-vault/ to Supabase private bucket
```

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Set a single master password for both `/certificates` and `/documents`:
   ```env
   VAULT_PASSWORD=your-strong-vault-password
   ```
   *(Avoid unescaped `$` characters in `.env.local`, as Next.js treats `$` as variable expansion.)*

3. **Run development server**
   ```bash
   npm run dev
   ```
   Visit [http://localhost:3000](http://localhost:3000).

4. **Type-check & production build**
   ```bash
   npm run typecheck
   npm run build
   npm start
   ```

## Editing Portfolio Content

All content is centralized in `src/data/`:
- **Profile, education, links**: `src/data/profile.ts`
- **Skills**: `src/data/skills.ts`
- **Projects**: `src/data/projects.ts` (replace `githubUrl: null` / `liveUrl: null` placeholders when ready)
- **Certificates**: `src/data/certificates.ts` (place PDFs/images in `private-vault/certificates/...`)
- **Presentations**: `src/data/presentations.ts` (place PDFs/PPTXs in `public/documents/presentations/`)
- **Documents**: `src/data/documents.ts`
- **Achievements timeline**: `src/data/achievements.ts`
- **Profile photos**: Swap images inside `public/images/profile/` and update `avatarUrl`, `aboutPhotoUrl`, and `photoGallery` in `src/data/profile.ts`.

## Supabase Setup (Required for Protected Files on Vercel)

Because Vercel serverless functions do not include gitignored local `private-vault/` files:

1. Create a Supabase project at [https://supabase.com](https://supabase.com).
2. Under **Storage**, create a **Private** bucket named `portfolio-vault` (ensure **Public bucket** is OFF).
3. Add to `.env.local`:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   SUPABASE_VAULT_BUCKET=portfolio-vault
   ```
4. Upload all local `private-vault/` files to the private bucket:
   ```bash
   npm run vault:sync
   ```

## Deploying to Vercel

1. Push your repository to GitHub (verify `git status` shows **NO** `my document/`, `certificate/`, `private-vault/`, or `.env.local` files!).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add Environment Variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (your Vercel URL, e.g. `https://tejaswini-rakhunde.vercel.app`)
   - `VAULT_PASSWORD`
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_VAULT_BUCKET=portfolio-vault`
   - `RESEND_API_KEY` & `CONTACT_TO_EMAIL` *(optional, for live email delivery from Contact form)*
4. Deploy!

## Scalability, Feasibility & Future Scope

- **Feasibility:** Production-ready architecture — security headers, `no-store`/`noindex` vault headers, constant-time password verification, path-traversal protection, and honeypot/Zod contact validation are all implemented.
- **Scalability:** Static/ISR Next.js pages scale cleanly on Vercel's CDN. Note that in-memory rate limiting (`attemptsMap` in `src/lib/vault.ts` and `contactLimits` in `src/app/api/contact/route.ts`) resets per serverless instance; for stricter production throttling under concurrent load, back it with Redis/Upstash KV.
- **Future Scope:** Distributed rate limiting (Upstash/Redis), automated unit tests for `src/lib/vault.ts` (token tamper/expiry, path traversal), and Playwright smoke tests for vault unlock/contact flows.

## Contributing

1. Fork the repository and create a branch (`git checkout -b feature/your-feature`).
2. Never commit `.env.local`, `private-vault/` documents, or personal IDs.
3. Run `npm run typecheck`, `npm run lint`, and `npm run build` before opening a PR.

## License

Personal portfolio — all rights reserved to Tejaswini Rakhunde.
