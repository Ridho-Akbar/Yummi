# Yumm!

Platform pre-order makanan harian & katering rumahan dengan dukungan dwibahasa (English default / Bahasa Indonesia), mode gelap/terang, katalog menu siap antar, kalender ketersediaan dapur, dan dashboard admin terintegrasi.

> **Panduan Admin** kini terintegrasi langsung di dalam dashboard pada rute `/admin/guide` dan hanya dapat diakses oleh akun ber-role `admin` atau `superadmin`.

---

## Tech Stack

| Komponen | Versi / Layanan | Peran |
|---|---|---|
| Next.js | 16.3.8 (App Router) | Framework utama & streaming SSR |
| React | 19.2.8 | UI library |
| TypeScript | 5.x (strict) | Type-safety penuh |
| Tailwind CSS | 4.x | Styling, light/dark mode tokens |
| Supabase | Postgres + Auth + Storage + RLS | Database, Google OAuth, Upload gambar |
| lucide-react | Terbaru | Ikonografi UI |
| bcryptjs | Terbaru | Hash sandi akses pesanan tamu |
| Zod | 4.x | Validasi input form & server action |
| Telegram Bot API | Opsional | Notifikasi real-time pesanan baru |

**Runtime minimum:** Node.js 20.19+

---

## Panduan Setup Lengkap (Developer)

### 1. Instalasi & Environment Variables

Salin berkas `.env.example` menjadi `.env.local` lalu jalankan aplikasi secara lokal:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Isi seluruh variabel berikut di `.env.local` ( dan di dashboard hosting produksi seperti Vercel):

| Variabel | Kegunaan | Eksposur |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL proyek Supabase Anda | Publik |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Anon / Publishable key Supabase | Publik |
| `SUPABASE_SERVICE_ROLE_KEY` | Bypass RLS untuk rate limit & sinkronisasi server | **Hanya Server** |
| `IP_HASH_SALT` | String acak panjang untuk hashing IP rate limiting | **Hanya Server** |
| `NEXT_PUBLIC_SITE_URL` | URL domain utama aplikasi untuk link notifikasi | Publik |
| `TELEGRAM_BOT_TOKEN` | Token bot Telegram dari `@BotFather` (opsional) | **Hanya Server** |
| `TELEGRAM_CHAT_ID` | ID chat/grup tujuan notifikasi pesanan (opsional) | **Hanya Server** |

> **Keamanan:** Jangan pernah memberi prefix `NEXT_PUBLIC_` pada variabel rahasia (`SUPABASE_SERVICE_ROLE_KEY`, `IP_HASH_SALT`, `TELEGRAM_BOT_TOKEN`). Rotasi service role key secara berkala.

---

### 2. Setup Database Supabase (1 Kali Eksekusi)

Seluruh struktur database tersedia dalam satu file siap pakai di **`supabase/schema.sql`** — Anda tidak perlu menjalankan query secara terpisah.

Langkah pemasangan:
1. Buat project baru di [Supabase Dashboard](https://supabase.com/dashboard).
2. Buka menu **SQL Editor** → **New query**.
3. Salin seluruh isi file **`supabase/schema.sql`** dari repository ini dan tempelkan ke SQL Editor.
4. Klik **Run** satu kali.

File `supabase/schema.sql` tersebut secara otomatis membuat:
- **17 tabel inti**: profil pengguna (`profiles`), produk (`products`), jadwal (`schedule`), pesanan (`orders`), rate limit & percobaan sandi, log perubahan status/pembayaran/role, notifikasi admin, peringatan kapasitas, pengaturan situs (`site_settings`), FAQ, link sosial media, pin produk beranda (`homepage_pins`), carousel menu (`carousel_images`), dan audit log.
- **Seluruh Index, View publik (`public_orders`)**, serta **Trigger** pembuat profil otomatis dan generator kode pesanan (`YUM-YYYYMM-XXXX`).
- **Seluruh fungsi RPC Postgres** untuk perhitungan kapasitas harian, laporan pendapatan bulanan, produk terlaris, pelanggan teratas, timeline pesanan, dan manajemen role.
- **Kebijakan Row Level Security (RLS)** yang memisahkan akses publik, pelanggan login, admin, dan superadmin.
- **Storage Bucket `product-images`** beserta kebijakan akses baca publik & unggah admin.
- **Data awal pengaturan situs (`site_settings`)** agar halaman depan langsung siap digunakan.

---

### 3. Konfigurasi Google OAuth di Supabase

1. Buat kredensial **OAuth Client ID** (Web Application) di Google Cloud Console dengan Authorized Redirect URI menuju URL callback proyek Supabase Anda.
2. Buka **Supabase Dashboard → Authentication → Providers → Google**, aktifkan provider lalu masukkan Client ID dan Client Secret.
3. Pada **Authentication → URL Configuration**, tambahkan Site URL serta Redirect URL aplikasi Anda (`/api/auth/callback`).

---

### 4. Menjadikan Akun Pertama sebagai Superadmin

Sistem memisahkan role `user`, `admin`, dan `superadmin` untuk mencegah pencabutan akses admin secara tidak sengaja:

1. Jalankan aplikasi lalu login **minimal 1 kali** menggunakan tombol **Sign in with Google** (aksi ini otomatis membuat baris profil Anda di tabel `profiles`).
2. Buka **Supabase Dashboard → Table Editor → tabel `profiles`**.
3. Cari baris milik email Anda, lalu ubah nilai kolom **`role`** dari `user` menjadi **`superadmin`** dan simpan.
4. Segarkan halaman web; menu **Admin Dashboard** akan muncul pada menu akun Anda. Dari dalam `/admin/users`, superadmin dapat menaikkan atau menurunkan role admin lain.

---

### 5. Storage Gambar & Cleanup Otomatis

- **Batas Ukuran Gambar**: Bucket `product-images` dibuat otomatis oleh `supabase/schema.sql`. Untuk menyesuaikan batas ukuran unggahan per file (default Supabase gratis 50 MB), ubah di **Supabase Dashboard → Storage → Settings**.
- **Pembersihan Data Lama (Opsional)**: Untuk proyek produksi jangka panjang, aktifkan ekstensi `pg_cron` melalui **Supabase Dashboard → Database → Extensions** dan jadwalkan pembersihan rutin tabel `password_attempts`, `order_rate_limit`, serta `notifications` yang sudah dibaca di atas 30 hari.

---

## Catatan Arsitektur

- **Menu & Keranjang Melayang**: Halaman `/menu` menggunakan state lokal untuk memilih beberapa hidangan sekaligus, kemudian meneruskan parameter URL terstruktur menuju `/order` agar form langsung terisi otomatis.
- **Navigasi Non-Blocking**: Setiap rute publik maupun admin dilengkapi berkas `loading.tsx` dan batas `<Suspense>` agar transisi halaman langsung merespons tanpa menunggu seluruh kueri selesai.
- **Pengaturan Dinamis Tanpa Kode**: Nama toko, logo kustom, hero section (judul, gambar, metrik, janji layanan), testimoni pelanggan, FAQ, carousel 21:9, pin produk unggulan, serta sandi akses tamu semuanya dapat diubah melalui `/admin/settings`.

---

## Daftar Halaman Utama

| URL | Deskripsi | Akses |
|---|---|---|
| `/` | Beranda dinamis, hidangan favorit, testimoni & kalender | Publik |
| `/menu` | Katalog menu, carousel promo & keranjang melayang | Publik |
| `/order` | Formulir pemesanan (akun Google atau tamu dengan sandi) | Publik |
| `/order/success` | Halaman konfirmasi & kode pesanan | Publik |
| `/login` | Login Google atau lanjut pesan sebagai tamu | Publik |
| `/terms` | Syarat ketentuan & kebijakan privasi | Publik |
| `/admin` | Dashboard statistik, pesanan hari ini & alert kapasitas | Admin |
| `/admin/orders` | Kelola pesanan (tampilan kalender, daftar, edit & ekspor CSV) | Admin |
| `/admin/products` | Kelola katalog hidangan, harga, stok ready & kuota harian | Admin |
| `/admin/schedule` | Atur ketersediaan tanggal & penutupan rentang libur | Admin |
| `/admin/reports` | Grafik pendapatan 12 bulan, produk & pelanggan teratas | Admin |
| `/admin/users` | Manajemen pengguna & riwayat perubahan role | Admin |
| `/admin/reminders` | Pengingat otomatis H-2, H-1, Hari-H & terlewat | Admin |
| `/admin/settings` | Pengaturan logo, hero, testimoni, FAQ, carousel & keamanan | Admin |
| `/admin/guide` | Panduan operasional harian dashboard admin | Admin |

---

## Lisensi

Proyek privat. Tidak untuk didistribusikan ulang tanpa izin.
