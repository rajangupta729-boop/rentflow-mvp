# RentFlow MVP (Next.js + Supabase)

Implementation of the rent collection/tenant ops MVP described in `Project.MD`. Built with the Next.js App Router and Supabase for auth, database, and storage.

## Quickstart
1) Install deps (Node 18+): `npm install`
2) Configure env (copy `.env.example` -> `.env.local`):
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```
3) Apply database schema:
```
supabase db push --local --file supabase/migrations/0001_init.sql
```
4) Run dev server: `npm run dev` -> open http://localhost:3000

Without env keys, the UI renders with sample data from `lib/sample-data.ts` so you can explore layout immediately.

## Features mapped to PRD
- **Rent collection:** Payments list with status (due/partial/paid), outstanding total, and receipts view; ready to wire to Razorpay/Stripe webhooks.
- **Tenant management:** Tenant directory tied to units with KYC/agreement URL fields (stored in Supabase storage).
- **Property management:** Properties and units with rent, deposit, due day, occupancy status.
- **Maintenance:** Ticket board with priority, status, and cost tracking.
- **Owner dashboard:** Summary metrics, dues table, and maintenance alerts in `/dashboard`.

## Supabase schema
- Core tables: `users`, `properties`, `units`, `tenants`, `agreements`, `payments`, `maintenance_tickets`, `reminders`
- Enums: `app_role`, `ticket_status`, `ticket_priority`, `payment_status`
- Migration file: `supabase/migrations/0001_init.sql`

## Where to extend next
1) **Auth:** Enable email/password or magic-link auth via `@supabase/auth-helpers-nextjs` and guard `/dashboard`.
2) **Payments:** Add `/api/razorpay` + `/api/stripe` webhooks to mark `payments` paid/failed and upload receipts to storage.
3) **Notifications:** Connect SMS/WhatsApp provider (Twilio/Gupshup) to send reminders using `reminders` table as a log.
4) **Reports:** Add PDF/CSV exports for income timeline and outstanding dues.
