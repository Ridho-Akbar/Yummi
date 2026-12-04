import Link from "next/link";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata() {
  const locale = await getLocale();
  return {
    title: locale === "id" ? "Login gagal" : "Sign-in failed",
  };
}

export default async function AuthCodeErrorPage() {
  const locale = await getLocale();
  const isId = locale === "id";

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-surface px-6 py-12">
      <div className="w-full max-w-sm space-y-6 rounded-2xl border border-border-subtle bg-surface-elevated p-8 text-center shadow-sm">
        <h1 className="font-display text-2xl font-semibold text-ink">
          {isId ? "Login gagal" : "Sign-in failed"}
        </h1>
        <p className="text-sm text-ink-muted">
          {isId
            ? "Ada masalah saat menghubungi Google. Coba lagi, atau pesan langsung tanpa login."
            : "Something went wrong while connecting with Google. Try again, or place an order directly as a guest."}
        </p>
        <div className="flex flex-col gap-3">
          <Link
            href="/login"
            className="rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b]"
          >
            {isId ? "Coba login lagi" : "Try signing in again"}
          </Link>
          <Link
            href="/order"
            className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
          >
            {isId ? "Pesan tanpa akun" : "Order without an account"}
          </Link>
        </div>
      </div>
    </main>
  );
}