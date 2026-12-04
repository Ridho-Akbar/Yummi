# Yumm!

A daily food pre-order and homestyle catering platform featuring bilingual support (English default / Indonesian), light & dark themes, ready-to-deliver menu catalog, live kitchen availability calendar, and a comprehensive admin dashboard.

> **Admin Guide** is located inside the admin panel at `/admin/guide` and is accessible exclusively to authenticated `admin` and `superadmin` accounts.

---

## Tech Stack

| Component | Version / Service | Role |
|---|---|---|
| Next.js | 16.3.8 (App Router) | Core framework & streaming SSR |
| React | 19.2.8 | UI library |
| TypeScript | 5.x (strict) | End-to-end type safety |
| Tailwind CSS | 4.x | Styling & theme design tokens |
| Supabase | Postgres + Auth + Storage + RLS | Database, Google OAuth, image uploads |
| lucide-react | Latest | Interface iconography |
| bcryptjs | Latest | Guest order passcode hashing |
| Zod | 4.x | Input & Server Action validation |
| Telegram Bot API | Optional | Real-time order alerts |

**Minimum runtime:** Node.js 20.19+

---

## Developer Setup Guide

### 1. Installation & Environment Variables

Copy `.env.example` to `.env.local` and start the local development server:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure the following environment variables in `.env.local` and your production hosting provider:

| Variable | Purpose | Exposure |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Public |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase anon / publishable key | Public |
| `SUPABASE_SERVICE_ROLE_KEY` | Bypasses RLS for server rate limits & sync | **Server Only** |
| `IP_HASH_SALT` | Long random secret used to hash IPs for rate limiting | **Server Only** |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for notification links | Public |
| `TELEGRAM_BOT_TOKEN` | Telegram Bot token from `@BotFather` (optional) | **Server Only** |
| `TELEGRAM_CHAT_ID` | Target Telegram chat/group ID for notifications (optional) | **Server Only** |

> **Security Note:** Never add the `NEXT_PUBLIC_` prefix to secret keys (`SUPABASE_SERVICE_ROLE_KEY`, `IP_HASH_SALT`, `TELEGRAM_BOT_TOKEN`). Rotate the service role key periodically.

---

### 2. Supabase Database Setup (Single-Run)

The entire database schema is consolidated into one ready-to-execute file at **`supabase/schema.sql`** so everything is provisioned in a single step.

Setup steps:
1. Create a new project in the [Supabase Dashboard](https://supabase.com/dashboard).
2. Navigate to **SQL Editor** → **New query**.
3. Copy the entire contents of **`supabase/schema.sql`** and paste it into the editor.
4. Click **Run** once.

Running `supabase/schema.sql` sets up:
- **All 17 tables**: `profiles`, `products`, `schedule`, `orders`, `order_rate_limit`, `password_attempts`, `order_status_logs`, `order_payment_logs`, `role_change_logs`, `notifications`, `capacity_alerts`, `site_settings`, `faqs`, `social_links`, `homepage_pins`, `carousel_images`, and `settings_audit_logs`.
- **All indexes, the `public_orders` calendar view**, automatic user profile creation trigger, and advisory-locked order code generator (`YUM-YYYYMM-XXXX`).
- **All PostgreSQL RPC functions** for daily capacity validation, monthly revenue reports, top dishes, top customers, order timelines, and role management.
- **Row Level Security (RLS) policies** protecting customer records and admin operations.
- **`product-images` Storage bucket** and public-read / admin-write storage policies.
- **Initial default configuration rows** in `site_settings` so the storefront renders cleanly right away.

---

### 3. Google OAuth Setup in Supabase

1. Create a Web Application **OAuth Client ID** in Google Cloud Console and add your Supabase auth callback URI as an authorized redirect URI.
2. In **Supabase Dashboard → Authentication → Providers → Google**, enable Google Sign-In and paste your Client ID and Client Secret.
3. Under **Authentication → URL Configuration**, register your Site URL and your app callback route (`/api/auth/callback`).

---

### 4. Promoting Your First Superadmin

User roles are separated into `user`, `admin`, and `superadmin` so admin privileges cannot be accidentally wiped out:

1. Start the app and sign in **at least once** with **Sign in with Google** (this triggers automatic creation of your row in `profiles`).
2. Open **Supabase Dashboard → Table Editor → `profiles`**.
3. Find your account row, update the **`role`** column from `user` to **`superadmin`**, and save.
4. Refresh the app; the **Admin Dashboard** entry will appear under your account menu. From `/admin/users`, a superadmin can promote or demote admins.

---

### 5. Image Storage & Maintenance

- **Upload Limits**: The `product-images` bucket is created automatically by `supabase/schema.sql`. You can adjust maximum upload size (default 50 MB on Supabase free tier) in **Supabase Dashboard → Storage → Settings**.
- **Automated Log Cleanup (Optional)**: For long-running production deployments, enable the `pg_cron` extension under **Supabase Dashboard → Database → Extensions** and schedule periodic pruning for `password_attempts`, `order_rate_limit`, and read `notifications` older than 30 days.

---

## Architecture Notes

- **Menu & Floating Cart**: `/menu` manages dish selection in local React state and serializes selected items into the `/order` URL query string so the order form pre-fills immediately.
- **Non-Blocking Navigation**: Public and admin segments include dedicated `loading.tsx` skeletons and `<Suspense>` boundaries so route transitions render immediately while data loads.
- **Dynamic Admin CMS**: Store name, custom logo upload, Hero copy/image/metrics/promises, customer testimonials, FAQs, 21:9 Menu promo carousel, homepage dish pins, and guest order passcodes are all editable inside `/admin/settings`.

---

## Main Routes

| URL | Description | Access |
|---|---|---|
| `/` | Dynamic storefront, featured dishes, reviews & live calendar | Public |
| `/menu` | Dish catalog, promo carousel & floating cart | Public |
| `/order` | Order checkout form (Google account or guest passcode) | Public |
| `/order/success` | Order confirmation & tracking code | Public |
| `/login` | Google OAuth sign-in or guest checkout shortcut | Public |
| `/terms` | Terms of service & privacy policy | Public |
| `/admin` | KPI overview, today's deliveries & capacity alerts | Admin |
| `/admin/orders` | Calendar & searchable order list, editing & CSV export | Admin |
| `/admin/products` | Dish catalog, pricing, ready stock & daily capacity | Admin |
| `/admin/schedule` | Availability calendar & bulk date-range blocking | Admin |
| `/admin/reports` | 12-month revenue chart, top dishes & top customers | Admin |
| `/admin/users` | User directory & role change audit history | Admin |
| `/admin/reminders` | Automated D-2, D-1, Today & overdue order alerts | Admin |
| `/admin/settings` | Logo, storefront copy, testimonials, FAQs, banners & security | Admin |
| `/admin/guide` | Internal operational manual for store admins | Admin |

---

## License

Private project. Not for redistribution without permission.