# meSothing

## Setup
1. Install Node.js 20+ and run `npm install`.
2. In Supabase SQL Editor run `supabase/schema.sql`, `supabase/knowledge-hub.sql`, then `supabase/secure-knowledge-ingest.sql`.
3. Create your admin in Supabase Authentication > Users, keep public sign-ups disabled, then add the user's Auth UUID: `insert into public.admins(user_id) select id from auth.users where email='YOU@EXAMPLE.COM' on conflict do nothing;`
4. Set Vercel/local env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publishable/anon only), `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP`, and sensitive server-only `CRON_SECRET`.
5. Admin routes: `/admin` for property listings and `/admin/knowledge` for Knowledge Hub review.

RSS imports use a secret-authenticated database function; never put a service-role key in the app. Imported articles stay pending until an admin approves them. Public sign-ups should remain disabled.

## Vercel
The scheduled RSS job runs daily at 02:30 UTC (08:00 India time). Redeploy after environment changes.

## Launch checklist
- Replace/delete demo properties.
- Verify admin access and disable public sign-ups.
- Add spam protection to lead forms.
- Verify property details, address, contact and RERA numbers before publishing.
