import Link from "next/link";
import {
  Calendar,
  MessageCircle,
  Package,
  RefreshCw,
  Shield,
} from "lucide-react";
import { getSiteSettings } from "@/features/site/queries";
import { resolveStoreInfo } from "@/features/site/localize";
import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { PublicHeader } from "@/components/layout/PublicHeader";

export async function generateMetadata() {
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  return {
    title: `${locale === "id" ? "Ketentuan Layanan" : "Terms of Service"} — ${settings.storeInfo.name}`,
    description:
      locale === "id"
        ? `Ketentuan pemesanan, kebijakan privasi, dan pengembalian dana ${settings.storeInfo.name}.`
        : `Ordering guidelines, refund policy, and privacy terms for ${settings.storeInfo.name}.`,
  };
}

export default async function TermsPage() {
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  const dict = getDictionary(locale);
  const storeInfo = resolveStoreInfo(settings.storeInfo, locale);
  const storeName = storeInfo.name;
  const isId = locale === "id";

  const sections = isId
    ? [
        {
          id: "pemesanan",
          Icon: Calendar,
          title: "Ketentuan Pemesanan",
          items: [
            "Pesanan pre-order disarankan minimal H-1 hingga H-2 sebelum tanggal pengantaran, dan H-5 untuk paket prasmanan atau boks skala besar.",
            "Pesanan dikonfirmasi admin melalui WhatsApp dalam 1×24 jam setelah formulir dikirim.",
            "Perubahan tanggal atau rincian menu dapat diajukan maksimal 2 hari sebelum pengiriman selama kuota dapur masih tersedia.",
            `${storeName} berhak menutup atau menolak pesanan apabila kapasitas masak harian untuk tanggal tersebut sudah penuh.`,
            "Mohon periksa kembali menu, jumlah porsi, dan alamat pengantaran sebelum mengirim pesanan.",
          ],
        },
        {
          id: "pembayaran",
          Icon: Package,
          title: "Pembayaran dan Pengembalian Dana",
          items: [
            "Pembayaran dapat dilakukan secara DP (uang muka) atau lunas sesuai kesepakatan dengan admin.",
            "Pelunasan wajib diselesaikan sebelum kurir dapur berangkat mengantar pesanan.",
            "Pembatalan lebih dari 5 hari sebelum tanggal pengiriman: dana dikembalikan 100%.",
            "Pembatalan 2–5 hari sebelum tanggal pengiriman: dana dikembalikan 50%.",
            "Pembatalan kurang dari 48 jam sebelum pengiriman: DP tidak dapat dikembalikan karena bahan segar telah disiapkan.",
            `Pembatalan dari pihak ${storeName} akibat kondisi mendesak akan dikembalikan penuh 100%.`,
          ],
        },
        {
          id: "privasi",
          Icon: Shield,
          title: "Kebijakan Privasi",
          items: [
            "Kami mengumpulkan nama, nomor WhatsApp, alamat kirim, dan catatan pesanan semata-mata untuk pemrosesan serta pengiriman makanan.",
            "Data pelanggan tidak pernah dijual atau dibagikan ke pihak ketiga tanpa izin.",
            `Data lengkap hanya dapat diakses oleh tim pengelola ${storeName} yang berwenang.`,
            "Pada kalender ketersediaan publik, hanya nama pemesan yang tampil untuk transparansi jadwal. Nomor telepon dan alamat selalu dirahasiakan.",
            "Pelanggan dapat mengajukan penghapusan riwayat data pribadi kapan saja melalui admin WhatsApp.",
          ],
        },
        {
          id: "kualitas",
          Icon: RefreshCw,
          title: "Kualitas Masakan & Komplain",
          items: [
            `${storeName} menjamin seluruh hidangan dimasak segar pada hari pengantaran menggunakan bahan bermutu.`,
            "Apabila terdapat kekurangan porsi atau kendala kemasan saat tiba, laporkan maksimal 1×24 jam disertai foto bukti.",
            "Keluhan yang terverifikasi akan ditindaklanjuti dengan pengiriman ulang porsi pengganti atau kompensasi yang disepakati.",
          ],
        },
        {
          id: "kontak",
          Icon: MessageCircle,
          title: "Hubungi Kami",
          items: [
            "Untuk pertanyaan seputar menu, katering kantor, atau perubahan jadwal, hubungi tim dapur melalui WhatsApp.",
            `Jam layanan admin: ${storeInfo.hours || "Senin – Sabtu, 08.00 – 20.00 WIB"}.`,
          ],
        },
      ]
    : [
        {
          id: "ordering",
          Icon: Calendar,
          title: "Pre-Order & Scheduling Terms",
          items: [
            "Regular pre-orders are recommended at least 1–2 days prior to delivery, and 5 days ahead for large catering events.",
            "Orders are reviewed and confirmed via WhatsApp within 24 hours of submission.",
            "Date or dish adjustments may be requested up to 2 days before delivery, subject to daily kitchen quota.",
            `${storeName} reserves the right to close slots once daily cooking capacity is full.`,
            "Please review your dish quantities and delivery address carefully before submitting.",
          ],
        },
        {
          id: "payment",
          Icon: Package,
          title: "Payment & Refunds",
          items: [
            "Payments may be completed as an advance deposit or full settlement per admin instructions.",
            "Remaining balances must be settled prior to kitchen dispatch.",
            "Cancellations made more than 5 days ahead qualify for a 100% refund.",
            "Cancellations 2–5 days before delivery qualify for a 50% refund.",
            "Cancellations within 48 hours of delivery are non-refundable as fresh ingredients are already procured.",
            `If ${storeName} cancels due to unforeseen circumstances, a full 100% refund is guaranteed.`,
          ],
        },
        {
          id: "privasi",
          Icon: Shield,
          title: "Privacy Policy",
          items: [
            "We collect your name, WhatsApp contact, address, and order notes solely for food preparation and delivery.",
            "Customer details are never sold or shared with unauthorized third parties.",
            `Full order records are accessible only to authorized ${storeName} kitchen coordinators.`,
            "Only customer first/display names appear on the public schedule calendar; phone numbers and addresses remain strictly private.",
            "You may request deletion of your personal order history at any time via WhatsApp admin.",
          ],
        },
        {
          id: "quality",
          Icon: RefreshCw,
          title: "Freshness & Issue Resolution",
          items: [
            `${storeName} prepares every dish fresh on delivery day using vetted ingredients.`,
            "If there is an issue with portion count or packaging on arrival, notify us within 24 hours with a photo.",
            "Verified claims are resolved promptly with replacement portions or a mutually agreed refund.",
          ],
        },
        {
          id: "contact",
          Icon: MessageCircle,
          title: "Contact Kitchen",
          items: [
            "For custom menus, office catering quotes, or schedule changes, reach our team on WhatsApp.",
            `Kitchen service hours: ${storeInfo.hours || "Monday – Saturday, 08:00 – 20:00"}.`,
          ],
        },
      ];

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-surface bg-pattern-grid">
      <PublicHeader
        storeName={storeName}
        logoUrl={settings.storeInfo.logoUrl}
        showHomeLink
        showMenuLink
        showOrderBtn
      />

      <main className="relative z-10 mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-16">
        <div className="mb-7 sm:mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-yumm-accent sm:text-xs">
            {dict.terms.eyebrow}
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold leading-tight text-ink sm:mt-2 sm:text-4xl">
            {dict.terms.title}
          </h1>
          <p className="mt-2.5 break-words text-sm leading-relaxed text-ink-muted sm:mt-4 sm:text-base">
            {dict.terms.subtitle}
          </p>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {sections.map((section) => {
            const Icon = section.Icon;
            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-2xl border border-border-subtle bg-surface-elevated p-4 sm:p-8"
              >
                <header className="mb-3 flex items-center gap-3 sm:mb-4 sm:gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-yumm-pink/10 sm:h-10 sm:w-10">
                    <Icon
                      size={18}
                      strokeWidth={2.2}
                      className="text-yumm-accent"
                    />
                  </div>
                  <h2 className="min-w-0 font-display text-base font-bold text-ink sm:text-xl">
                    {section.title}
                  </h2>
                </header>

                <ul className="space-y-2 sm:space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-xs sm:gap-3 sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yumm-pink dark:bg-yumm-accent sm:mt-2" />
                      <span className="min-w-0 flex-1 break-words leading-relaxed text-ink-muted">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 sm:mt-8 sm:p-5">
          <p className="break-words text-xs leading-relaxed text-ink sm:text-sm">
            <strong>{dict.terms.noteTitle}</strong> {dict.terms.noteBody}
          </p>
        </div>

        <div className="mt-6 text-center sm:mt-8">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-yumm-hover sm:px-6 sm:py-3 sm:text-sm"
          >
            {dict.terms.startOrder}
          </Link>
        </div>
      </main>

      <footer className="border-t border-border-subtle bg-surface-elevated px-4 py-6 sm:px-6 sm:py-8">
        <div className="mx-auto max-w-3xl text-center">
          <Link
            href="/"
            className="font-display text-lg font-bold text-yumm-accent sm:text-xl"
          >
            {storeName}
          </Link>
          <p className="mt-1.5 text-[11px] text-ink-muted sm:mt-2 sm:text-xs">
            &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
