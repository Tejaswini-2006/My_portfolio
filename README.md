# Tejaswini Rakhunde — Developer Portfolio

A modern, responsive, dark/light-mode developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React** — featuring a **server-side password-protected Certificate & Document Vault** ready for **Supabase Storage** private buckets and **Vercel** deployment.

## Features

- **Home / Hero**: Animated editorial hero with profile placeholder, Download Resume button, View Projects, Contact, social links, verified highlights strip, featured projects, skills snapshot, and vault preview.
- **About Me**: Education timeline (SPPU / NMIET TEIT, HSC, SSC), technical interests, development journey, goals, and campus leadership.
- **Technical Skills**: Categorized skills (Programming, Frontend, Backend & Data, Hardware & IoT, Tools) managed centrally.
- **Projects Catalog & Detail Pages**: Searchable/filterable project grid (by category and technology) with dedicated `/projects/[slug]` pages containing overview, problem statement, proposed solution, features, tech stack, layered system architecture, README content, GitHub/live link placeholders, and screenshot gallery with lightbox.
- **Protected Digital Certificate Vault (`/certificates`)**:
  - Folder-style category tabs (`Hackathons`, `Internships`, `Workshops & Training`, `Courses`, `Technical Events`, `Achievements & LOR`).
  - Search, year filter, and Grid/List toggle.
  - Hover metadata tooltip (desktop) and tap info button (mobile).
  - **Real server-side password protection** — original files live in `private-vault/` (never in `public/`), verified via salted `scrypt` hashes + timing-safe comparison, issuing short-lived `HttpOnly` HMAC-signed session cookies (or **Supabase Storage signed URLs** in production).
  - Supports **per-document passwords** via `VAULT_DOC_PASSWORDS_JSON`.
- **Documents Folder (`/documents`)**: Organized tabs (`Resume`, `Academic`, `Project-Reports`, `Research-Papers`, `Presentations`, `Other`). Resume is publicly downloadable; academic records require server-side unlock.
- **Achievements Timeline (`/achievements`)**: Vertical chronological timeline with category filters and deep links into protected certificates.
- **Contact Form (`/contact`)**: Client + server Zod validation, honeypot spam protection, rate limiting, and optional **Resend** email delivery.
- **SEO & UX**: Dark/Light toggle, custom 404 page, loading skeletons, OpenGraph metadata, `sitemap.xml`, `robots.txt`.

## Privacy & Security Notice

> **Important:**
> - Your original local folders `my document/` and `certificate/` are **gitignored** and excluded from version control so sensitive personal/government IDs are never pushed to GitHub or deployed publicly.
> - Protected certificates and academic records are copied into `private-vault/` (outside `public/`), also gitignored.
> - Never store plaintext passwords in source code. Always use salted `scrypt` hashes in `.env.local` or Vercel Environment Variables.
> - Please review the email address on your resume (`tejawinirakhunde06@gmail.com` vs `tejaswinirakhunde06@gmail.com`) in `src/data/profile.ts` before publishing.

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
        unlock/route.ts       # Scrypt verification + HttpOnly cookie grant
        lock/route.ts         # Clears vault session cookie
        file/[id]/route.ts    # Streams private-vault/ OR 302 Supabase signed URL
    about/page.tsx
    achievements/page.tsx
    certificates/page.tsx
    contact/page.tsx
    documents/page.tsx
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
    profile.ts
    projects.ts
    skills.ts
  lib/
    utils.ts
    vault.ts
  types/
    portfolio.ts
public/
  documents/resume/           # Public ATS resume PDF
  images/
    profile/                  # Drop your portrait here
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
  hash-password.mjs           # Generate salted scrypt hashes for .env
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
   Generate a salted password hash and session secret:
   ```bash
   npm run vault:hash -- "YourStrongVaultPassword"
   ```
   Paste `VAULT_PASSWORD_HASH` and `VAULT_SESSION_SECRET` into `.env.local`.

   *(Optional)* For different passwords on specific documents, generate hashes and add them as JSON in `VAULT_DOC_PASSWORDS_JSON`:
   ```env
   VAULT_DOC_PASSWORDS_JSON={"cyberthon-2026":"scrypt$...","academic-fy-result":"scrypt$..."}
   ```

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
- **Documents**: `src/data/documents.ts`
- **Achievements timeline**: `src/data/achievements.ts`
- **Profile photo**: Replace `public/images/profile/avatar-placeholder.svg` with your headshot and update `avatarUrl` in `src/data/profile.ts`.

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
   - `VAULT_PASSWORD_HASH`
   - `VAULT_SESSION_SECRET`
   - `VAULT_DOC_PASSWORDS_JSON` *(optional)*
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_VAULT_BUCKET=portfolio-vault`
   - `RESEND_API_KEY` & `CONTACT_TO_EMAIL` *(optional, for live email delivery from Contact form)*
4. Deploy!

## License

Personal portfolio — all rights reserved to Tejaswini Rakhunde.
