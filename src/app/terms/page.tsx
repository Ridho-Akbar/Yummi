import Link from "next/link";
import {
  Calendar,
  MessageCircle,
  Package,
  RefreshCw,
  Shield,
} from "lucide-react";
import { getSiteSettings } from "@/features/site/queries";
import { PublicHeader } from "@/components/layout/PublicHeader";

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return {
    title: `Ketentuan Layanan — ${settings.storeInfo.name}`,
    description: `Ketentuan pemesanan, kebijakan privasi, dan pengembalian dana ${settings.storeInfo.name}.`,
  };
}

export default async function TermsPage() {
  const settings = await getSiteSettings();
  const storeName = settings.storeInfo.name;

  const sections = [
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
        `Jam layanan admin: ${settings.storeInfo.hours || "Senin – Sabtu, 08.00 – 20.00 WIB"}.`,
      ],
    },
  ];

  return (
    <div className="min-h-dvh overflow-x-clip bg-surface">
      <PublicHeader storeName={storeName} backUrl="/" backLabel="Beranda" />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-16">
        <div className="mb-7 sm:mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
            Ketentuan Layanan
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold leading-tight text-ink sm:mt-2 sm:text-4xl">
            Syarat dan Ketentuan
          </h1>
          <p className="mt-2.5 break-words text-sm leading-relaxed text-ink-muted sm:mt-4 sm:text-base">
            Dengan melakukan pemesanan di {storeName}, kamu menyetujui rincian
            layanan di bawah ini agar proses masak dan pengantaran berjalan
            lancar.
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
                      className="text-yumm-pink dark:text-[#F07A56]"
                    />
                  </div>
                  <h2 className="min-w-0 font-display text-base font-bold text-ink sm:text-xl">
                    {section.title}
                  </h2>
                </header>

                <ul className="space-y-2 sm:space-y-2.5">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-xs sm:gap-3 sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yumm-pink dark:bg-[#F07A56] sm:mt-2" />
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
            <strong>Catatan:</strong> Ketentuan dapat disesuaikan sewaktu-waktu
            mengikuti kebijakan operasional dapur. Hubungi admin bila memerlukan
            penyesuaian khusus untuk acara besar.
          </p>
        </div>

        <div className="mt-6 text-center sm:mt-8">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:px-6 sm:py-3 sm:text-sm"
          >
            Mulai Pesan Sekarang
          </Link>
        </div>
      </main>

      <footer className="border-t border-border-subtle bg-surface-elevated px-4 py-6 sm:px-6 sm:py-8">
        <div className="mx-auto max-w-3xl text-center">
          <Link
            href="/"
            className="font-display text-lg font-bold text-yumm-pink dark:text-[#F07A56] sm:text-xl"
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
