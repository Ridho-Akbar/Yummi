import Link from "next/link";

export const metadata = {
  title: "Login gagal",
};

export default function AuthCodeErrorPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-surface px-6 py-12">
      <div className="w-full max-w-sm space-y-6 rounded-2xl border border-border-subtle bg-surface-elevated p-8 text-center shadow-sm">
        <h1 className="font-display text-2xl font-semibold text-ink">
          Aduh, login-nya gagal
        </h1>
        <p className="text-sm text-ink-muted">
          Ada masalah saat menghubungi Google. Coba lagi, atau pesan langsung
          tanpa login dari halaman pesan.
        </p>
        <div className="flex flex-col gap-3">
          <Link
            href="/login"
            className="rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b]"
          >
            Coba login lagi
          </Link>
          <Link
            href="/order"
            className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
          >
            Pesan tanpa akun
          </Link>
        </div>
      </div>
    </main>
  );
}