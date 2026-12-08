import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  Bell,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  LogIn,
  Package,
  Sparkles,
  Users,
  Wallet,
  ShoppingBag,
} from "lucide-react";
import { getSiteSettings } from "@/features/site/queries";
import { AdminGuideContentSkeleton } from "@/components/ui/PageSkeleton";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  return {
    title: `${locale === "id" ? "Panduan Admin" : "Admin Guide"} — ${settings.storeInfo.name}`,
    description:
      locale === "id"
        ? `Panduan penggunaan dashboard admin ${settings.storeInfo.name} untuk operasional harian.`
        : `Daily operations manual for the ${settings.storeInfo.name} admin dashboard.`,
  };
}

export default async function AdminGuidePage() {
  const locale = await getLocale();
  const isId = locale === "id";

  const quickLinks = [
    { href: "#login", label: isId ? "Akses" : "Access", Icon: LogIn },
    { href: "#dashboard", label: isId ? "Dasbor" : "Dashboard", Icon: BarChart3 },
    { href: "#orders", label: isId ? "Kelola Pesanan" : "Orders", Icon: ClipboardList },
    { href: "#payments", label: isId ? "Pembayaran" : "Payments", Icon: Wallet },
    { href: "#products", label: isId ? "Produk & Stok" : "Products & Stock", Icon: Package },
    { href: "#menu", label: isId ? "Halaman Menu" : "Public Menu", Icon: ShoppingBag },
    { href: "#schedule", label: isId ? "Jadwal" : "Schedule", Icon: CalendarDays },
    { href: "#content", label: isId ? "Konten & Carousel" : "Storefront & Carousel", Icon: Sparkles },
    { href: "#users", label: isId ? "Pengguna" : "Users", Icon: Users },
    { href: "#reminders", label: isId ? "Pengingat" : "Reminders", Icon: Bell },
    { href: "#faq", label: "FAQ", Icon: HelpCircle },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <header>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-yumm-pink dark:text-[#F07A56]">
          {isId ? "Internal Admin" : "Admin Only"}
        </p>
        <h1 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
          {isId ? "Panduan Penggunaan Dashboard" : "Admin Operations Guide"}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
          {isId
            ? "Panduan operasional harian untuk mengelola dapur dan storefront tanpa istilah teknis."
            : "Day-to-day operational guide for running your kitchen and storefront from the admin panel."}
        </p>
      </header>

      <nav className="rounded-yumm-lg border border-border-subtle bg-surface-elevated p-3.5 shadow-sm sm:p-4">
        <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
          {isId ? "Langsung ke bagian" : "Jump to section"}
        </p>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:pb-0">
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-surface-muted px-3 py-1.5 font-display text-[11px] font-semibold text-ink-muted transition-colors hover:bg-yumm-pink hover:text-white sm:px-3.5 sm:text-xs"
            >
              <link.Icon size={12} strokeWidth={2.5} />
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <Suspense fallback={<AdminGuideContentSkeleton />}>
        <GuideBodyContent isId={isId} />
      </Suspense>
    </div>
  );
}

async function GuideBodyContent({ isId }: { isId: boolean }) {
  const settings = await getSiteSettings();
  const storeName = settings.storeInfo.name;

  const faqs = isId
    ? [
        {
          q: "Apa bedanya 'Menu Siap Antar' dengan 'Pre-Order'?",
          a: "Menu Siap Antar (Ready Stock) adalah produk yang sudah tersedia dan siap dikirim hari ini. Pre-Order adalah pesanan untuk tanggal acara di masa depan dengan batas kuota harian (Max Pre-Order).",
        },
        {
          q: "Bagaimana kalau pelanggan salah memasukkan data?",
          a: "Buka detail pesanan, klik Edit pesanan, ubah data yang diperlukan, lalu Simpan. Jika status masih pending, daftar menu juga bisa ikut diubah.",
        },
        {
          q: "Bagaimana kalau pelanggan membatalkan pesanan?",
          a: "Buka detail pesanan dan ubah status menjadi Dibatalkan. Kuota kapasitas harian otomatis terlepas untuk pelanggan lain.",
        },
        {
          q: "Kenapa pesanan tidak bisa dikonfirmasi?",
          a: "Kemungkinan kapasitas harian produk untuk tanggal tersebut sudah penuh. Naikkan Max Pre-Order di menu Produk atau diskusikan tanggal lain dengan pelanggan.",
        },
        {
          q: "Bagaimana cara mengubah banner promo di halaman Menu?",
          a: "Buka menu Pengaturan > Carousel Menu, unggah gambar baru, dan crop sesuai rasio banner 21:9.",
        },
      ]
    : [
        {
          q: "What is the difference between Ready Stock and Pre-Order?",
          a: "Ready Stock tracks freshly prepared dishes available for same-day dispatch. Pre-Order applies to future scheduled delivery dates limited by each dish's Daily Capacity.",
        },
        {
          q: "What if a customer enters wrong contact or address details?",
          a: "Open the order detail page, click Edit order, adjust the fields, and save. While an order is still Pending, you can also edit line items and quantities.",
        },
        {
          q: "How do I cancel an order and free kitchen slots?",
          a: "Open the order detail page and change its status to Cancelled. Daily capacity for those dishes is released automatically.",
        },
        {
          q: "Why can't I reactivate or confirm an order?",
          a: "Daily production capacity for one or more items on that date may be full. Increase Daily Capacity under Products or agree on another date with the customer.",
        },
        {
          q: "How do I update branding, hero text, logo, or promo banners?",
          a: "Go to Settings. You can upload your logo, edit Hero metrics/promises, manage testimonials, pin featured dishes, or crop 21:9 Menu promo banners without touching code.",
        },
      ];

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="space-y-4 sm:space-y-5">
        <GuideSection
          id="login"
          Icon={LogIn}
          title={isId ? "Akses Admin" : "Admin Access"}
          description={
            isId
              ? "Cara masuk dan melindungi halaman admin."
              : "How staff access the dashboard safely."
          }
        >
          <ol className="space-y-2 text-xs text-ink-muted sm:text-sm">
            <Step number={1}>
              {isId
                ? `Buka ${storeName} lalu masuk menggunakan akun Google yang terdaftar.`
                : `Open ${storeName} and sign in with your authorized Google account.`}
            </Step>
            <Step number={2}>
              {isId
                ? "Buka avatar profil di kanan atas dan pilih Dashboard Admin."
                : "Click your profile avatar in the top-right corner and select Admin Dashboard."}
            </Step>
            <Step number={3}>
              {isId
                ? "Halaman admin dan panduan ini hanya dapat dibuka oleh akun ber-role Admin atau Superadmin."
                : "All admin routes and this guide are strictly restricted to users with Admin or Superadmin roles."}
            </Step>
          </ol>
        </GuideSection>

        <GuideSection
          id="dashboard"
          Icon={BarChart3}
          title={isId ? "Dasbor" : "Dashboard"}
          description={
            isId
              ? "Ringkasan bisnis dan hal-hal yang butuh perhatian hari ini."
              : "Daily KPIs, today's deliveries, and capacity warnings."
          }
        >
          <ul className="space-y-2 text-sm text-ink-muted">
            <ListItem>
              <strong>{isId ? "Empat kartu statistik." : "Four KPI cards."}</strong>{" "}
              {isId
                ? "Total pesanan, menunggu konfirmasi, sudah dikonfirmasi, dan masuk hari ini."
                : "Total orders, awaiting confirmation, confirmed, and new orders received today."}
            </ListItem>
            <ListItem>
              <strong>{isId ? "Pesanan Hari Ini." : "Today's Orders."}</strong>{" "}
              {isId
                ? "Daftar pesanan yang dijadwalkan dikirim hari ini."
                : "Deliveries scheduled for today so kitchen prep stays on schedule."}
            </ListItem>
            <ListItem>
              <strong>{isId ? "Alert Kapasitas." : "Capacity Alerts."}</strong>{" "}
              {isId
                ? "Menampilkan hidangan yang kuota hariannya sudah terisi 80% atau lebih."
                : "Highlights dishes reaching 80% or more of their daily pre-order capacity."}
            </ListItem>
          </ul>
        </GuideSection>

        <GuideSection
          id="orders"
          Icon={ClipboardList}
          title={isId ? "Kelola Pesanan" : "Orders Management"}
          description={
            isId
              ? "Semua pesanan masuk, dari pending sampai selesai."
              : "Review incoming orders from pending through completion."
          }
        >
          <SubHeading>
            {isId ? "Melihat & Mencari Pesanan" : "Viewing & Filtering"}
          </SubHeading>
          <p className="text-sm text-ink-muted">
            {isId
              ? "Gunakan tampilan Kalender untuk melihat sebaran tanggal atau tampilan Daftar untuk mencari berdasarkan kode, nama, nomor HP, atau filter status & pembayaran."
              : "Switch between Calendar view (daily spread) and List view (search by order code, customer, phone, or filter by status & payment)."}
          </p>
          <SubHeading>{isId ? "Status Pesanan" : "Order Statuses"}</SubHeading>
          <StatusList isId={isId} />
          <InfoBox tone="warning">
            {isId
              ? "Jika pesanan dibatalkan lalu ingin diaktifkan ulang, kapasitas produk di tanggal tersebut wajib masih mencukupi."
              : "Reactivating a cancelled order checks daily dish capacity for that delivery date first."}
          </InfoBox>
        </GuideSection>

        <GuideSection
          id="payments"
          Icon={Wallet}
          title={isId ? "Kelola Pembayaran" : "Payment Tracking"}
          description={
            isId
              ? "Catat DP, sisa bayar, dan pelunasan."
              : "Track unpaid orders, deposits (DP), and full settlements."
          }
        >
          <ol className="space-y-2 text-sm text-ink-muted">
            <Step number={1}>
              {isId
                ? "Buka halaman detail pesanan dari daftar atau kalender."
                : "Open an order detail page from the list or calendar."}
            </Step>
            <Step number={2}>
              {isId
                ? "Pada panel Pembayaran, klik Ubah status pembayaran."
                : "In the Payment card, click Update payment status."}
            </Step>
            <Step number={3}>
              {isId
                ? "Pilih Belum bayar, DP (isi nominal uang muka), atau Lunas lalu Simpan."
                : "Choose Unpaid, DP (enter deposit amount), or Paid, then save."}
            </Step>
          </ol>
        </GuideSection>

        <GuideSection
          id="products"
          Icon={Package}
          title={isId ? "Produk & Stok" : "Products & Stock"}
          description={
            isId
              ? "Atur katalog makanan, harga, stok siap antar, dan kuota pre-order."
              : "Manage menu items, pricing, ready stock, and daily pre-order capacity."
          }
        >
          <ul className="space-y-2 text-sm text-ink-muted">
            <ListItem>
              <strong>{isId ? "Stok Siap Antar:" : "Ready Stock:"}</strong>{" "}
              {isId
                ? "Jumlah porsi matang yang tersedia untuk pengiriman hari ini."
                : "Portions prepared and ready for immediate same-day orders."}
            </ListItem>
            <ListItem>
              <strong>{isId ? "Kapasitas Harian:" : "Daily Capacity:"}</strong>{" "}
              {isId
                ? "Batas maksimal porsi pre-order yang bisa diproduksi per hari."
                : "Maximum daily pre-order quota allowed per delivery date."}
            </ListItem>
          </ul>
        </GuideSection>

        <GuideSection
          id="menu"
          Icon={ShoppingBag}
          title={isId ? "Halaman Menu Publik" : "Public Menu Catalog"}
          description={
            isId
              ? "Cara pelanggan memilih hidangan dan melanjutkan ke formulir pesan."
              : "How customers browse dishes and check out."
          }
        >
          <p className="text-sm text-ink-muted">
            {isId
              ? "Pelanggan dapat memfilter menu berdasarkan Siap Antar, Termurah, atau Stok Habis, lalu menambahkan item ke keranjang sebelum diarahkan ke formulir pesan."
              : "Customers filter dishes by Ready Today, Lowest Price, or Sold Out, add items to the floating cart bar, and proceed directly to the pre-filled order form."}
          </p>
        </GuideSection>

        <GuideSection
          id="schedule"
          Icon={CalendarDays}
          title={isId ? "Jadwal Dapur" : "Kitchen Schedule"}
          description={
            isId
              ? "Atur tanggal buka, libur, atau rentang tutup panjang."
              : "Open or close delivery dates individually or in bulk."
          }
        >
          <p className="text-sm text-ink-muted">
            {isId
              ? "Klik tanggal mana saja di halaman Jadwal untuk menutup/membuka slot serta menambahkan catatan hari libur. Gunakan tombol Atur rentang tanggal untuk penutupan massal."
              : "Click any date on the Schedule calendar to toggle availability and leave a note, or use Bulk date range to block off holidays."}
          </p>
        </GuideSection>

        <GuideSection
          id="content"
          Icon={Sparkles}
          title={isId ? "Konten, Logo & Carousel" : "Storefront, Logo & Carousel"}
          description={
            isId
              ? "Ubah identitas toko dan tampilan halaman depan dari Pengaturan."
              : "Customize store branding, storefront copy, and banners from Settings."
          }
        >
          <ul className="space-y-2 text-sm text-ink-muted">
            <ListItem>
              <strong>{isId ? "Info & Logo:" : "Store & Logo:"}</strong>{" "}
              {isId
                ? "Unggah logo baru serta ubah nama, jam buka, alamat, dan kontak toko."
                : "Upload your brand logo and edit store name, tagline, address, and opening hours."}
            </ListItem>
            <ListItem>
              <strong>{isId ? "Hero, Keunggulan & Testimoni:" : "Hero, Highlights & Testimonials:"}</strong>{" "}
              {isId
                ? "Kelola judul, gambar hero, metrik, janji layanan, serta ulasan pelanggan secara dinamis."
                : "Edit hero banner copy/image/metrics, value propositions, ordering steps, and customer reviews."}
            </ListItem>
            <ListItem>
              <strong>{isId ? "Carousel & Pin Produk:" : "Carousel & Pinned Dishes:"}</strong>{" "}
              {isId
                ? "Atur banner promo 21:9 untuk halaman Menu dan pin menu unggulan di beranda."
                : "Upload 21:9 promo banners for the Menu page and pin signature dishes on the homepage."}
            </ListItem>
          </ul>
        </GuideSection>

        <GuideSection
          id="users"
          Icon={Users}
          title={isId ? "Pengguna & Hak Akses" : "Users & Role Control"}
          description={
            isId
              ? "Pembagian peran User, Admin, dan Superadmin."
              : "Role hierarchy across User, Admin, and Superadmin."
          }
        >
          <div className="space-y-2">
            <div className="rounded-yumm border border-yumm-coral/30 bg-yumm-coral/5 p-3">
              <p className="text-sm font-semibold text-yumm-coral">Superadmin</p>
              <p className="mt-1 text-xs text-ink-muted">
                {isId
                  ? "Akses penuh termasuk mempromosikan atau mencabut akses admin lain."
                  : "Highest privilege; can promote users to admin and demote admins back to user."}
              </p>
            </div>
            <div className="rounded-yumm border border-yumm-lilac/30 bg-yumm-lilac/5 p-3">
              <p className="text-sm font-semibold text-yumm-lilac">Admin</p>
              <p className="mt-1 text-xs text-ink-muted">
                {isId
                  ? "Mengelola pesanan, produk, jadwal, laporan, pengingat, dan pengaturan."
                  : "Manages orders, dishes, schedules, reports, reminders, and storefront settings."}
              </p>
            </div>
            <div className="rounded-yumm border border-border-subtle bg-surface-muted p-3">
              <p className="text-sm font-semibold text-ink-muted">User</p>
              <p className="mt-1 text-xs text-ink-muted">
                {isId
                  ? "Pelanggan yang login dengan Google dan dapat memesan tanpa sandi tamu."
                  : "Signed-in customers who can check out without needing the guest passcode."}
              </p>
            </div>
          </div>
        </GuideSection>

        <GuideSection
          id="reminders"
          Icon={Bell}
          title={isId ? "Pengingat Otomatis" : "Automated Reminders"}
          description={
            isId
              ? "Notifikasi terkelompok berdasarkan tanggal kirim."
              : "Time-bucketed alerts grouped by scheduled event date."
          }
        >
          <p className="text-sm text-ink-muted">
            {isId
              ? "Pesanan aktif otomatis dikelompokkan ke Hari Ini, Sudah Lewat, Besok (H-1), dan 2 Hari Lagi (H-2) agar tidak ada pesanan yang terlewat."
              : "Active orders automatically appear under Today, Overdue, Tomorrow (D-1), and In 2 Days (D-2) so kitchen deadlines are never missed."}
          </p>
        </GuideSection>

        <GuideSection
          id="faq"
          Icon={HelpCircle}
          title={isId ? "Pertanyaan Umum Admin" : "Admin FAQ"}
          description={
            isId
              ? "Jawaban cepat untuk skenario operasional harian."
              : "Quick answers for common operational questions."
          }
        >
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-yumm border border-border-subtle bg-surface-muted/40 p-4"
              >
                <p className="font-display text-sm font-bold text-ink">{faq.q}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </GuideSection>
      </div>

      <div className="rounded-yumm-lg border border-yumm-lemon/40 bg-yumm-lemon/10 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <AlertCircle size={18} strokeWidth={2.2} className="mt-0.5 shrink-0 text-yumm-coral" />
          <div className="min-w-0 flex-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
            <p className="font-display font-bold text-ink">
              {isId ? "Pengaturan Teknis & Database" : "Technical & Database Setup"}
            </p>
            <p className="mt-1">
              {isId
                ? "Panduan instalasi environment, konfigurasi OAuth, serta skema database lengkap tersedia pada README repository dan folder supabase untuk tim developer."
                : "Environment configuration, OAuth setup, and full database provisioning instructions are maintained in the repository README and supabase schema file for developers."}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/admin/settings"
                className="inline-flex items-center rounded-xl bg-yumm-pink px-3.5 py-1.5 font-display text-xs font-semibold text-white transition-colors hover:bg-yumm-coral"
              >
                {isId ? "Buka Pengaturan" : "Open Settings"}
              </Link>
              <Link
                href="/admin/orders"
                className="inline-flex items-center rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:bg-surface-muted"
              >
                {isId ? "Kelola Pesanan" : "Manage Orders"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GuideSection({
  id,
  Icon,
  title,
  description,
  children,
}: {
  id: string;
  Icon: typeof LogIn;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-yumm-lg border border-border-subtle bg-surface-elevated p-4 shadow-sm sm:p-6"
    >
      <header className="mb-3.5 flex items-start gap-3 sm:mb-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yumm-pink/10">
          <Icon size={18} strokeWidth={2.2} className="text-yumm-pink dark:text-[#F07A56]" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-base font-bold text-ink sm:text-lg">{title}</h2>
          <p className="mt-0.5 break-words text-xs text-ink-muted sm:text-sm">{description}</p>
        </div>
      </header>
      <div className="space-y-3 text-xs sm:text-sm [&_p]:break-words [&_p]:leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-4 border-t border-border-subtle pt-3 font-display text-xs font-bold uppercase tracking-wide text-ink first:mt-0 first:border-0 first:pt-0 sm:text-sm">
      {children}
    </h3>
  );
}

function Step({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yumm-pink text-[10px] font-bold text-white">
        {number}
      </span>
      <span className="min-w-0 flex-1 break-words pt-0.5 text-xs leading-relaxed sm:text-sm">
        {children}
      </span>
    </li>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <CheckCircle2
        size={15}
        strokeWidth={2.5}
        className="mt-0.5 shrink-0 text-yumm-pink dark:text-[#F07A56]"
      />
      <span className="min-w-0 flex-1 break-words text-xs leading-relaxed sm:text-sm">
        {children}
      </span>
    </li>
  );
}

function InfoBox({ tone, children }: { tone: "info" | "warning"; children: React.ReactNode }) {
  const styles =
    tone === "warning"
      ? "border-amber-500/40 bg-amber-500/10"
      : "border-yumm-lilac/30 bg-yumm-lilac/5";
  return (
    <div className={`rounded-yumm border px-3.5 py-2.5 text-xs sm:px-4 sm:py-3 sm:text-sm ${styles}`}>
      <div className="flex gap-2">
        <AlertCircle size={15} strokeWidth={2.2} className="mt-0.5 shrink-0 text-ink-muted" />
        <div className="min-w-0 flex-1 break-words leading-relaxed text-ink">{children}</div>
      </div>
    </div>
  );
}

function StatusList({ isId }: { isId: boolean }) {
  const statuses = isId
    ? [
        {
          label: "Pending",
          color: "bg-yumm-coral/15 text-yumm-coral",
          desc: "Pesanan baru masuk, belum dikonfirmasi.",
        },
        {
          label: "Dikonfirmasi",
          color: "bg-yumm-lilac/15 text-yumm-lilac",
          desc: "Sudah dihubungi, tanggal dan detail sudah fix.",
        },
        {
          label: "Selesai",
          color: "bg-yumm-mint/30 text-emerald-700 dark:text-emerald-300",
          desc: "Pesanan sudah dikirim atau diambil pelanggan.",
        },
        {
          label: "Dibatalkan",
          color: "bg-surface-muted text-ink-muted",
          desc: "Pesanan dibatalkan; kapasitas otomatis dilepas.",
        },
      ]
    : [
        {
          label: "Pending",
          color: "bg-yumm-coral/15 text-yumm-coral",
          desc: "Newly submitted, awaiting confirmation.",
        },
        {
          label: "Confirmed",
          color: "bg-yumm-lilac/15 text-yumm-lilac",
          desc: "Customer contacted; delivery slot and menu locked.",
        },
        {
          label: "Done",
          color: "bg-yumm-mint/30 text-emerald-700 dark:text-emerald-300",
          desc: "Order successfully delivered or picked up.",
        },
        {
          label: "Cancelled",
          color: "bg-surface-muted text-ink-muted",
          desc: "Cancelled order; daily quota automatically released.",
        },
      ];

  return (
    <ul className="mt-2.5 space-y-2">
      {statuses.map((s) => (
        <li key={s.label} className="flex items-start gap-2.5 text-xs sm:text-sm">
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${s.color}`}
          >
            {s.label}
          </span>
          <span className="min-w-0 break-words pt-0.5 text-ink-muted">{s.desc}</span>
        </li>
      ))}
    </ul>
  );
}
