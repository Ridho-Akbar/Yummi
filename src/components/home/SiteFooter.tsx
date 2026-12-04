import Link from "next/link";
import { MapPin, Phone, Mail, Clock, UtensilsCrossed } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  ShopeeIcon,
  TikTokIcon,
  TokopediaIcon,
  TwitterIcon,
  WhatsappIcon,
  YoutubeIcon,
  GlobeIcon,
} from "./SocialIcon";
import type { StoreInfo, FooterContent } from "@/features/site/types";
import type { SocialLink } from "@/features/social-links/types";

interface SiteFooterProps {
  store: StoreInfo;
  footer: FooterContent;
  socialLinks: SocialLink[];
}

type IconComponent = (props: {
  size?: number;
  className?: string;
}) => React.ReactElement;

const PLATFORM_META: Record<
  string,
  { label: string; Icon: IconComponent }
> = {
  instagram: { label: "Instagram", Icon: InstagramIcon },
  facebook: { label: "Facebook", Icon: FacebookIcon },
  tiktok: { label: "TikTok", Icon: TikTokIcon },
  twitter: { label: "Twitter/X", Icon: TwitterIcon },
  youtube: { label: "YouTube", Icon: YoutubeIcon },
  whatsapp: { label: "WhatsApp", Icon: WhatsappIcon },
  shopee: { label: "Shopee", Icon: ShopeeIcon },
  tokopedia: { label: "Tokopedia", Icon: TokopediaIcon },
  website: { label: "Website", Icon: GlobeIcon },
};

export function SiteFooter({
  store,
  footer,
  socialLinks,
}: SiteFooterProps) {
  const hasContact =
    store.address || store.phone || store.email || store.hours;
  const hasSocial = socialLinks.length > 0;

  return (
    <footer className="overflow-x-clip border-t border-border-subtle bg-surface-elevated">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:gap-12">
          {/* Column 1: Brand */}
          <div className="min-w-0 lg:pr-4">
            <Link
              href="/"
              className="inline-flex max-w-full items-center gap-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-yumm-pink text-white sm:h-8 sm:w-8">
                <UtensilsCrossed className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
              </span>
              <span className="truncate">{store.name}</span>
            </Link>
            {store.tagline && (
              <p className="mt-2.5 break-words text-xs font-semibold text-ink sm:text-sm">
                {store.tagline}
              </p>
            )}
            {footer.tagline && (
              <p className="mt-1.5 max-w-sm break-words text-xs leading-relaxed text-ink-muted sm:text-sm">
                {footer.tagline}
              </p>
            )}

            {hasSocial && (
              <div className="mt-5 flex flex-wrap gap-2">
                {socialLinks.map((link) => {
                  const meta = PLATFORM_META[link.platform];
                  if (!meta) return null;
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={meta.label}
                      title={meta.label}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-muted transition-colors hover:border-yumm-pink/40 hover:bg-yumm-pink hover:text-white sm:h-10 sm:w-10"
                    >
                      <meta.Icon size={17} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Column 2: Contact */}
          {hasContact && (
            <div className="min-w-0">
              <h3 className="font-display text-xs font-bold uppercase tracking-wide text-ink sm:text-sm sm:normal-case">
                Hubungi Dapur
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs sm:mt-4 sm:space-y-3 sm:text-sm">
                {store.address && (
                  <li className="flex min-w-0 gap-2.5 text-ink-muted">
                    <MapPin
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-yumm-pink dark:text-[#F07A56]"
                    />
                    <span className="min-w-0 break-words leading-relaxed">{store.address}</span>
                  </li>
                )}
                {store.phone && (
                  <li className="flex min-w-0 gap-2.5 text-ink-muted">
                    <Phone
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-yumm-pink dark:text-[#F07A56]"
                    />
                    <span className="min-w-0 break-all font-mono text-xs sm:text-sm">
                      {store.phone}
                    </span>
                  </li>
                )}
                {store.email && (
                  <li className="flex min-w-0 gap-2.5 text-ink-muted">
                    <Mail
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-yumm-pink dark:text-[#F07A56]"
                    />
                    <a
                      href={`mailto:${store.email}`}
                      className="min-w-0 break-all transition-colors hover:text-yumm-pink dark:hover:text-[#F07A56]"
                    >
                      {store.email}
                    </a>
                  </li>
                )}
                {store.hours && (
                  <li className="flex min-w-0 gap-2.5 text-ink-muted">
                    <Clock
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-yumm-pink dark:text-[#F07A56]"
                    />
                    <span className="min-w-0 break-words">{store.hours}</span>
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Column 3: Navigation */}
          <div className="min-w-0">
            <h3 className="font-display text-xs font-bold uppercase tracking-wide text-ink sm:text-sm sm:normal-case">
              Jelajahi
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:mt-4 sm:space-y-2.5 sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-block text-ink-muted transition-colors hover:text-yumm-pink dark:hover:text-[#F07A56]"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="inline-block text-ink-muted transition-colors hover:text-yumm-pink dark:hover:text-[#F07A56]"
                >
                  Menu Hari Ini
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className="inline-block text-ink-muted transition-colors hover:text-yumm-pink dark:hover:text-[#F07A56]"
                >
                  Pesan Pre-Order
                </Link>
              </li>
              <li>
                <Link
                  href="/documentation/features"
                  className="inline-block text-ink-muted transition-colors hover:text-yumm-pink dark:hover:text-[#F07A56]"
                >
                  Panduan Aplikasi
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border-subtle pt-5 sm:mt-10 sm:flex-row sm:gap-4 sm:pt-6">
          <p className="break-words text-center text-[11px] font-medium text-ink-muted sm:text-left sm:text-xs">
            {footer.copyright ||
              `© ${new Date().getFullYear()} ${store.name}. All rights reserved.`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/terms"
              className="text-[11px] font-semibold text-ink-muted transition-colors hover:text-yumm-pink dark:hover:text-[#F07A56] sm:text-xs"
            >
              Ketentuan Layanan
            </Link>
            <Link
              href="/terms#privasi"
              className="text-[11px] font-semibold text-ink-muted transition-colors hover:text-yumm-pink dark:hover:text-[#F07A56] sm:text-xs"
            >
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}