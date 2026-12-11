"use client";

import { homePath } from "@/lib/routes";
import { blogPath } from "@/lib/routes";
import { useState } from "react";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";
import { catalogPath, cheapHubPath, contactPath, galleryPath, locationPath, pick } from "@/lib/routes";
import { servicesPath } from "@/lib/routes";
import LanguageToggle from "./LanguageToggle";
import type { Locale } from "@/lib/routes";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Header({ liveLocales }: { liveLocales?: Locale[] } = {}) {
  const { t, locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const blogHref = blogPath(locale);
  const servicesHref = servicesPath(locale);

  const links = [
    { href: servicesHref, label: t.nav.services },
    { href: cheapHubPath(locale), label: pick(locale, { es: "Llantas baratas", en: "Cheap tires", pl: "Tanie opony" }) },
    { href: catalogPath(locale), label: t.nav.catalog },
    { href: galleryPath(locale), label: t.nav.gallery },
    { href: blogHref, label: t.nav.blog },
    { href: locationPath(locale), label: t.nav.location },
    { href: contactPath(locale), label: t.nav.contact },
  ];

  const focusRing =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-dia-night";

  return (
    <header className="dia-gutter sticky top-0 z-50 border-b-2 border-dia-yellow bg-dia-night text-white">
      <a href="#main-content" className="skip-to-content">
        {t.a11y.skipToContent}
      </a>
      <div className="container-site flex items-center justify-between gap-2 py-2 sm:gap-4 xl:gap-8">
        <Link
          href={homePath(locale)}
          className={`flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-lg ${focusRing}`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dia-yellow font-display text-base text-dia-ink">
            LP
          </span>
          <span className="flex flex-col leading-none">
            <span className="display whitespace-nowrap text-[1.35rem] sm:text-2xl">Los Paisas</span>
            <span className="mt-1 whitespace-nowrap font-sans text-xs font-bold uppercase tracking-[0.14em] text-white/80">
              Tires Shop
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label={t.a11y.primaryNav}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-2.5 text-[0.9375rem] font-semibold text-white transition hover:bg-dia-yellow hover:text-dia-ink ${focusRing}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle liveLocales={liveLocales} />
          {/* Desktop only: mobile uses the sticky MobileBar */}
          <a href={BUSINESS.phoneTel} className="pill-call hidden md:inline-flex">
            <PhoneIcon className="h-4 w-4" />
            {t.nav.call}
          </a>
          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-dia-yellow bg-transparent text-white xl:hidden ${focusRing}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t.a11y.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{t.a11y.menu}</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-[8px] rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-[8px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="container-site border-t border-white/15 bg-dia-night pb-5 pt-3 xl:hidden">
          <nav className="flex flex-col" aria-label={t.a11y.mobileNav}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-[52px] items-center border-b border-white/15 px-1 display text-[1.6rem] text-white ${focusRing}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a href={BUSINESS.phoneTel} className="pill-call">
                <PhoneIcon className="h-4 w-4" />
                {t.nav.call}
              </a>
              <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="pill-wa">
                <WhatsAppIcon className="h-4 w-4" />
                {t.nav.whatsapp}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
