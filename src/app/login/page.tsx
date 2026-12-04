import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Calendar, Lock, MessageCircle, ShoppingBag } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getSiteSettings } from "@/features/site/queries";
import { SignInButton } from "@/components/auth/SignInButton";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export const metadata = {
  title: "Masuk",
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string; error?: string }>;
}

const HIGHLIGHTS = [
  {
    Icon: Calendar,
    title: "Pre-order sesuai tanggal acara",
    desc: "Pesan jauh hari dan kunci kuota dapur sesuai jadwal pengantaranmu.",
  },
  {
    Icon: ShoppingBag,
    title: "Bisa pesan tanpa membuat akun",
    desc: "Login bersifat opsional. Gunakan sandi akses dari admin bila ingin memesan cepat.",
  },
  {
    Icon: MessageCircle,
    title: "Konfirmasi cepat via WhatsApp",
    desc: "Tim dapur langsung menindaklanjuti detail rasa, jam kirim, dan pembayaran.",
  },
];

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const [user, settings] = await Promise.all([
    getCurrentUser(),
    getSiteSettings(),
  ]);

  if (user) {
    redirect(params.next ?? "/");
  }

  const storeName = settings.storeInfo.name;

  return (
    <main className="grid min-h-dvh overflow-x-clip bg-surface lg:grid-cols-2">
      {/* Left Culinary Panel (desktop) */}
      <aside className="relative hidden overflow-hidden bg-[#1e1916] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-yumm-pink/25 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div className="relative flex items-center justify-between">
          <Link href="/" className="font-display text-3xl font-bold text-white">
            {storeName}
          </Link>
        </div>

        <div className="relative space-y-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Dapur Pre-Order &amp; Katering
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white xl:text-4xl">
              Hidangan hangat &amp; rapi untuk setiap acara spesialmu
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              Login bersifat opsional. Kamu tetap bisa memesan langsung tanpa
              mendaftar akun — cukup pakai sandi akses dari admin.
            </p>
          </div>

          <ul className="space-y-5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.Icon;
              return (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Icon size={16} strokeWidth={2.2} className="text-amber-300" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                      {item.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative">
          <p className="text-xs text-white/55">
            &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
          </p>
        </div>
      </aside>

      {/* Right Auth Card */}
      <div className="relative flex items-center justify-center bg-surface px-4 py-10 sm:px-6 sm:py-12">
        <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
          <ThemeToggle />
        </div>

        <div className="relative w-full max-w-md min-w-0">
          <div className="rounded-2xl border border-border-subtle bg-surface-elevated p-5 shadow-xl sm:p-8">
            <div className="text-center">
              <Link
                href="/"
                className="inline-block max-w-full truncate font-display text-2xl font-bold text-yumm-pink dark:text-[#F07A56] sm:text-3xl lg:hidden"
              >
                {storeName}
              </Link>

              <h1 className="mt-4 font-display text-xl font-bold leading-tight text-ink sm:mt-6 sm:text-3xl lg:mt-0">
                Masuk ke Akun
              </h1>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-ink-muted sm:mt-3 sm:text-sm">
                Login opsional. Kalau ingin langsung memesan, lanjut saja ke
                formulir pesanan.
              </p>
            </div>

            {params.error && (
              <div className="mt-5 rounded-xl border border-yumm-coral/35 bg-yumm-coral/10 px-3.5 py-2.5 text-xs text-yumm-coral sm:mt-6 sm:px-4 sm:py-3 sm:text-sm">
                {params.error === "missing_code" &&
                  "Google tidak mengirim kode otorisasi. Coba lagi."}
                {params.error === "auth_failed" &&
                  "Gagal masuk. Coba lagi atau hubungi admin."}
                {params.error === "oauth_failed" &&
                  "Tidak bisa menghubungi Google. Cek koneksi lalu coba lagi."}
              </div>
            )}

            <div className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4">
              <div className="[&>form]:w-full [&_button]:w-full">
                <SignInButton next={params.next} />
              </div>

              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-border-subtle" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted sm:text-[11px]">
                  atau
                </span>
                <span className="h-px flex-1 bg-border-subtle" />
              </div>

              <Link
                href="/order"
                className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 transition-colors hover:border-yumm-pink/50 hover:bg-surface-muted sm:gap-3 sm:px-4 sm:py-3"
              >
                <span className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-yumm-pink/12 text-yumm-pink dark:text-[#F07A56] sm:h-9 sm:w-9">
                    <ShoppingBag size={15} strokeWidth={2.2} />
                  </span>
                  <span className="flex min-w-0 flex-col items-start">
                    <span className="truncate font-display text-xs font-semibold text-ink sm:text-sm">
                      Pesan tanpa daftar
                    </span>
                    <span className="truncate text-[11px] text-ink-muted">
                      Langsung isi formulir pemesanan
                    </span>
                  </span>
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={2.2}
                  className="shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-yumm-pink dark:group-hover:text-[#F07A56]"
                />
              </Link>
            </div>

            <div className="mt-5 rounded-xl border border-border-subtle bg-surface-muted/70 px-3.5 py-2.5 sm:mt-6 sm:px-4 sm:py-3">
              <div className="flex gap-2.5">
                <Lock
                  size={14}
                  strokeWidth={2.5}
                  className="mt-0.5 shrink-0 text-yumm-pink dark:text-[#F07A56]"
                />
                <p className="min-w-0 break-words text-[11px] leading-relaxed text-ink-muted sm:text-xs">
                  Untuk pesanan tanpa akun, kamu memerlukan{" "}
                  <strong className="text-ink">sandi akses</strong> dari admin
                  via WhatsApp.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-ink-muted">
            Dengan masuk, kamu setuju dengan{" "}
            <Link
              href="/terms"
              className="font-semibold text-yumm-pink underline-offset-4 hover:underline dark:text-[#F07A56]"
            >
              ketentuan layanan
            </Link>{" "}
            kami.
          </p>
        </div>
      </div>
    </main>
  );
}