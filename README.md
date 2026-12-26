# meSothing

## Run locally (Node 20+)
1. `npm install`
2. Create a Supabase project. In SQL Editor, run `supabase/schema.sql` once.
3. Authentication > Users: add your admin user. Turn off public sign-ups.
4. In SQL Editor: `insert into admins select id from auth.users where email='YOU@EXAMPLE.COM';`
5. `cp .env.example .env.local` and fill in the values (Project Settings > API; use the anon key, never the service role key).
6. `npm run dev`, then open http://localhost:3000. Admin is at /admin.

Without Supabase the site shows built-in demo listings; forms and admin are inactive.

## Deploy to Vercel
1. Push the folder to a GitHub repository.
2. In Vercel, Add New > Project and import it (Next.js is detected automatically).
3. Add the four variables from `.env.example`, using your live URL for NEXT_PUBLIC_SITE_URL.
4. Deploy. Redeploy after changing any variable.

## Before launch
- Replace or delete demo listings.
- Set your WhatsApp number (until then, WhatsApp buttons open the contact page).
- Add an office address, phone, founder photo and full biography.
- Enter RERA numbers only after verifying them.
- Add spam protection (CAPTCHA or rate limiting) to the lead form.

## Structure
`app/` pages, admin, SEO; `components/` cards, filters, forms; `lib/` data and language; `supabase/` schema and security rules.
