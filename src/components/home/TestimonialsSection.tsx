import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Kami pesan 30 box Ayam Bakar Sambal Matah untuk rapat triwulan. Datang masih hangat jam 11.45, sambal dipisah rapi, dan semua peserta rapat habis bersih.",
    author: "Dimas Hartono",
    context: "Koordinator Acara Kantor · Kemang",
    menu: "Ayam Bakar Sambal Matah & Bento Kantor",
  },
  {
    quote:
      "Rendang Sapi dan Nasi Liwet Tampahnya penyelamat acara syukuran keluarga di rumah. Bumbu meresap, daging empuk, dan admin responsif konfirmasi dari H-2.",
    author: "Ratna Wijaya",
    context: "Acara Syukuran Keluarga · Jakarta Selatan",
    menu: "Nasi Liwet Tampah & Rendang Nusantara",
  },
  {
    quote:
      "Suka banget fitur kalendernya—langsung ketahuan tanggal yang masih kosong sebelum pesan. Salmon Mentai dan Mie Chili Oil-nya jadi langganan makan siang tim.",
    author: "Karina Putri",
    context: "Tim Kreatif · Senopati",
    menu: "Salmon Mentai Rice & Mie Chili Oil",
  },
];

export function TestimonialsSection() {
  return (
    <section className="overflow-x-clip bg-surface px-4 py-10 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 max-w-2xl sm:mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-yumm-pink dark:text-[#F07A56] sm:text-xs">
            Pengalaman Pelanggan
          </p>
          <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">
            Dipercaya untuk Makan Harian hingga Acara Penting
          </h2>
        </div>

        <div className="grid gap-3.5 sm:gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-4 sm:p-5"
            >
              <div className="min-w-0">
                <Quote
                  size={18}
                  strokeWidth={2}
                  className="text-yumm-pink/70 dark:text-[#F07A56]"
                  aria-hidden
                />
                <p className="mt-3 break-words text-xs leading-relaxed text-ink sm:text-sm">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-4 min-w-0 border-t border-border-subtle pt-3">
                <p className="truncate font-display text-xs font-bold text-ink sm:text-sm">
                  {item.author}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-ink-muted sm:text-xs">
                  {item.context}
                </p>
                <p className="mt-1 truncate font-mono text-[10px] font-medium text-yumm-pink dark:text-[#F07A56] sm:text-[11px]">
                  Menu: {item.menu}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
