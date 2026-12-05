"use client";

import { pick } from "@/lib/routes";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import { HERO_LITE } from "@/lib/photos";
import { useLanguage } from "@/contexts/LanguageContext";
import RatingBadge from "./RatingBadge";
import CtaButtons from "./CtaButtons";
import UsedPriceLine from "./UsedPriceLine";

/**
 * "Taller de Día" hero: huge uppercase H1 on paper, tagline + subtitle (docs-szkic/copy.md),
 * Call / WhatsApp / Directions pills above the fold on a 390px phone, real shop photo with the red price sticker.
 */
export default function HeroSplit() {
  const { t, locale } = useLanguage();
  return (
    <section id="top" className="dia-gutter relative overflow-hidden bg-dia-paper text-dia-ink">
      <div className="container-site grid gap-8 pb-16 pt-6 sm:pt-10 md:grid-cols-12 md:items-center md:gap-10 md:pb-20 md:pt-12">
        <div className="md:col-span-7">
          <h1 className="fade-up h1-dia">
            <span className="block">{t.hero.titleLine1}</span>
            <span className="mt-1 block">
              <span className="marker">{t.hero.titleLine2}</span>
            </span>
          </h1>
          <p className="mt-6 text-xl font-bold leading-snug sm:text-2xl">{t.hero.tagline}</p>
          <CtaButtons tone="dia" size="lg" directions={false} className="mt-6" />
          <p className="mt-6 text-[1.0625rem] leading-relaxed text-dia-ink-2 sm:text-lg">{t.hero.subtitle}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-semibold">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-dia-wa" aria-hidden />
              {pick(locale, { es: "Abierto hoy", en: "Open today", pl: "Dziś otwarte" })} {BUSINESS.hoursShort}
            </span>
            <span aria-hidden className="text-dia-ink-2">·</span>
            <span className="text-dia-ink-2">{BUSINESS.address}</span>
            <span aria-hidden className="text-dia-ink-2">·</span>
            <a
              href={BUSINESS.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-dia inline-flex min-h-[44px] items-center"
            >
              {t.hero.ctaDirections}
            </a>
          </p>
          <RatingBadge className="mt-2" />
        </div>

        <div className="md:col-span-5">
          {/* Photo is the hero; the sticker sits inside its frame so it never spills past the panel or the screen */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card bg-dia-ink sm:aspect-[16/10] md:aspect-[4/5]">
            <Image
              src={HERO_LITE.exterior.src}
              alt={HERO_LITE.exterior.alt[locale]}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 92vw, 40vw"
              className="object-cover object-center"
            />
            <div aria-hidden className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
              <UsedPriceLine />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
