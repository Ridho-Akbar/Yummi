import Link from "next/link";
import { ArrowRight, CalendarDays, Home, ShoppingBag } from "lucide-react";
import { ICON_SIZE } from "@/lib/icons";

export const metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang kamu cari tidak ada atau sudah dipindahkan.",
};

const QUICK_LINKS = [
  {
    href: "/",
    Icon: Home,
    label: "Beranda",
    desc: "Kembali ke halaman utama",
  },
  {
    href: "/order",
    Icon: ShoppingBag,
    label: "Pesan Sekarang",
    desc: "Langsung isi form pesanan",
  },
  {
    href: "/#kalender",
    Icon: CalendarDays,
    label: "Lihat Kalender",
    desc: "Cek jadwal dapur yang masih kosong",
  },
];

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center overflow-x-clip bg-surface px-4 py-10 sm:px-6 sm:py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center">
          <p className="font-mono text-5xl font-bold leading-none text-yumm-pink/25 dark:text-[#F07A56]/25 sm:text-8xl">
            404
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold leading-tight text-ink sm:text-4xl">
            Halaman tidak ditemukan
          </h1>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-ink-muted sm:mt-4 sm:text-base">
            Halaman yang kamu cari tidak tersedia atau tautannya sudah berubah.
          </p>
        </div>

        <div className="mt-7 grid items-start gap-2.5 sm:mt-10 sm:grid-cols-3 sm:gap-3">
          {QUICK_LINKS.map((link) => {
            const Icon = link.Icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-2xl border border-border-subtle bg-surface-elevated p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-yumm-pink/40 hover:shadow-md sm:p-4"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yumm-pink/10 sm:h-10 sm:w-10">
                  <Icon
                    size={17}
                    strokeWidth={2.2}
                    className="text-yumm-pink dark:text-[#F07A56]"
                  />
                </div>
                <p className="mt-2.5 font-display text-xs font-bold text-ink sm:mt-3 sm:text-sm">
                  {link.label}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-muted sm:text-xs">
                  {link.desc}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-yumm-pink dark:text-[#F07A56] sm:mt-3 sm:text-xs">
                  Buka
                  <ArrowRight
                    size={12}
                    strokeWidth={2.5}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center sm:mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:px-6 sm:py-3 sm:text-sm"
          >
            <Home size={ICON_SIZE.sm} strokeWidth={2.5} />
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
