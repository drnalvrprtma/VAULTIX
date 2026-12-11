# VAULTIX Website

Public landing page + admin dashboard. Next.js 16, TypeScript, Tailwind CSS 4, Supabase, Lucide icons.

## Run
```bash
npm install
cp .env.example .env.local   # fill in the VAULTIX project URL and publishable/anon key
npm run dev
```
Checks: `npm run typecheck && npm run lint && npm run build`.

## Database
Migrations live in `supabase/migrations/` (001 schema + RLS + seed, 002 neutral platform default). Both are already applied to the Supabase project `VAULTIX`.

## Create the first admin
1. Supabase Dashboard > Authentication > Users > Add user (email + your own password).
2. Edit and run `supabase/grant_admin.sql` in the SQL editor.
3. Sign in at `/admin/login`. Only users listed in `admin_users` get access; this is enforced by RLS in the database and re-checked on the server.

## Security notes
- Only the publishable/anon key is used. Never add the service_role key to the frontend or repository.
- Visitors can only read public data; every write requires an admin session.

## Deploy (Vercel)
Import the repository and set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`. Add the production URL under Supabase > Authentication > URL Configuration.
