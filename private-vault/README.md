# Private Document Vault (Server-Side Protected)

**IMPORTANT:** Files inside `private-vault/` are **NOT** served publicly by Next.js.
They are intentionally excluded from Git via `.gitignore` so sensitive certificates,
offer letters, and academic results are never exposed in a public repository or `public/` folder.

## Directory Layout

```
private-vault/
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
```

## Production (Vercel + Supabase Storage)

Vercel serverless functions cannot rely on gitignored local files.
For production deployment:

1. Create a **private** Supabase Storage bucket (default name: `portfolio-vault`).
2. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_VAULT_BUCKET` in `.env.local`.
3. Run `npm run vault:sync` to upload all files from `private-vault/` to the private bucket.
4. Set `VAULT_PASSWORD_HASH` (or per-document `VAULT_DOC_PASSWORDS_JSON`) and `VAULT_SESSION_SECRET` in Vercel Environment Variables.
