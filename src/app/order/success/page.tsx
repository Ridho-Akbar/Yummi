import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { CopyCodeButton } from "@/components/order/CopyCodeButton";
import { getSiteSettings } from "@/features/site/queries";

interface OrderSuccessPageProps {
  searchParams: Promise<{ code?: string }>;
}

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return { title: `Pesanan diterima — ${settings.storeInfo.name}` };
}

export default async function OrderSuccessPage({
  searchParams,
}: OrderSuccessPageProps) {
  const params = await searchParams;
  const code = params.code;
  const settings = await getSiteSettings();

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center overflow-x-clip bg-surface px-4 py-8 sm:px-6 sm:py-12">
      <div className="w-full max-w-md space-y-6 text-center sm:space-y-8">
        <Link
          href="/"
          className="inline-block max-w-[250px] truncate font-display text-2xl font-bold text-yumm-pink dark:text-[#F07A56] sm:text-3xl"
        >
          {settings.storeInfo.name}
        </Link>

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 sm:h-20 sm:w-20">
          <CheckCircle
            size={36}
            strokeWidth={2}
            className="text-emerald-600 dark:text-emerald-400"
          />
        </div>

        <div className="space-y-2 sm:space-y-3">
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Pesanan diterima!
          </h1>
          <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
            Tim dapur akan menghubungimu lewat WhatsApp untuk konfirmasi tanggal
            dan detail pengantaran.
          </p>
        </div>

        {code && (
          <div className="space-y-3 rounded-2xl border-2 border-dashed border-yumm-pink/40 bg-yumm-pink/5 px-4 py-3.5 sm:px-5 sm:py-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
                Kode Pesananmu
              </p>
              <p className="mt-1.5 break-all font-mono text-base font-bold text-yumm-pink dark:text-[#F07A56] sm:mt-2 sm:text-lg">
                {code}
              </p>
            </div>
            <CopyCodeButton code={code} />
          </div>
        )}

        <div className="rounded-2xl border border-border-subtle bg-surface-elevated p-4 text-left shadow-sm sm:p-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink-muted sm:text-xs">
            Langkah Selanjutnya
          </p>
          <ul className="mt-2.5 space-y-2 text-xs text-ink sm:mt-3 sm:text-sm">
            <li className="flex gap-2">
              <span className="font-mono font-semibold text-yumm-pink dark:text-[#F07A56]">
                1.
              </span>
              <span className="min-w-0 break-words">Tunggu pesan WhatsApp dari admin dalam 1×24 jam.</span>
            </li>
            <li className="flex gap-2">
              <span className="font-mono font-semibold text-yumm-pink dark:text-[#F07A56]">
                2.
              </span>
              <span className="min-w-0 break-words">Konfirmasi tanggal, alamat, dan detail porsi pesanan.</span>
            </li>
            <li className="flex gap-2">
              <span className="font-mono font-semibold text-yumm-pink dark:text-[#F07A56]">
                3.
              </span>
              <span className="min-w-0 break-words">Lakukan pembayaran DP atau lunas sesuai instruksi admin.</span>
            </li>
          </ul>
        </div>

        <Link
          href="/"
          className="inline-block rounded-xl bg-yumm-pink px-5 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-[#a83415] dark:hover:bg-[#ea613b] sm:px-6 sm:py-3 sm:text-sm"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}