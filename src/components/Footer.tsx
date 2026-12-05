"use client";

import { blogPath } from "@/lib/routes";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";
import { catalogPath, cheapHubPath, contactPath, galleryPath, locationPath, pick, privacyPath } from "@/lib/routes";
import { servicesPath } from "@/lib/routes";
import {
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./Icons";

export default function Footer() {
  const { t, locale } = useLanguage();
  const year = new Date().getFullYear();
  const blogHref = blogPath(locale);
  const servicesHref = servicesPath(locale);

  const socialClass =
    "inline-flex items-center justify-center min-h-[48px] min-w-[48px] rounded-full border border-white/25 p-3 text-white transition hover:bg-dia-yellow hover:text-dia-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-dia-night";

  return (
    <footer className="border-t-4 border-dia-yellow bg-dia-night text-white">
      <div className="container-site px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="display text-[2.25rem] text-white sm:text-[2.75rem]">
              {BUSINESS.name}
            </p>
            <p className="mt-3 max-w-md text-white/80">
              {t.footer.tagline}
            </p>
            <address className="mt-4 not-italic text-white">
              <p>{BUSINESS.address}</p>
              <p className="mt-1 text-white/80">{t.location.hoursLabel}: {t.location.hoursValue}</p>
              <p className="mt-1">
                <a
                  href={BUSINESS.phoneTel}
                  className="display inline-flex min-h-[44px] items-center text-[1.75rem] text-dia-yellow hover:underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
            </address>
            <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-0 text-[0.95rem] font-semibold text-white/85">
              <Link href={servicesHref} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-dia-yellow">
                {t.nav.services}
              </Link>
              <Link href={catalogPath(locale)} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-dia-yellow">
                {t.nav.catalog}
              </Link>
              <Link href={galleryPath(locale)} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-dia-yellow">
                {pick(locale, { es: "Galería", en: "Gallery", pl: "Galeria" })}
              </Link>
              <Link href={cheapHubPath(locale)} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-dia-yellow">
                {pick(locale, { es: "Llantas baratas", en: "Cheap tires", pl: "Tanie opony" })}
              </Link>
              <Link href={locationPath(locale)} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-dia-yellow">
                {t.nav.location}
              </Link>
              <Link href={blogHref} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-dia-yellow">
                {t.nav.blog}
              </Link>
              <Link href={contactPath(locale)} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-dia-yellow">
                {t.nav.contact}
              </Link>
              <Link href={privacyPath(locale)} className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-dia-yellow">
                {t.footer.privacy}
              </Link>
            </nav>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={BUSINESS.instagramShop}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
                aria-label={`${t.contact.instagramShop} (${BUSINESS.instagramShopHandle})`}
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
                aria-label={`${t.contact.instagramTires} (${BUSINESS.instagramHandle})`}
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
                aria-label={t.a11y.facebook}
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
                aria-label={t.a11y.tiktok}
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
                aria-label={t.a11y.whatsapp}
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.phoneTel}
                className={socialClass}
                aria-label={t.a11y.call}
              >
                <PhoneIcon className="h-5 w-5" />
              </a>
            </div>
            <div className="flex flex-wrap gap-x-4 sm:justify-end">
              <a
                href={BUSINESS.instagramShop}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-sm font-bold text-white/80 transition hover:text-dia-yellow"
              >
                {BUSINESS.instagramShopHandle}
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-sm font-bold text-white/80 transition hover:text-dia-yellow"
              >
                {BUSINESS.instagramHandle}
              </a>
            </div>
            <p className="text-xs text-white/70">
              © {year} {BUSINESS.name}. {t.footer.rights}{" "}
              <Link href={privacyPath(locale)} className="font-semibold text-white/70 hover:text-dia-yellow">
                {t.footer.privacy}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
