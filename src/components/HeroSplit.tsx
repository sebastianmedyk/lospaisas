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
    <section id="top" className="relative overflow-hidden bg-dia-paper text-dia-ink">
      <div className="container-site grid gap-8 px-4 pb-12 pt-6 sm:px-6 sm:pt-10 md:grid-cols-12 md:items-center md:gap-10 md:pb-20 md:pt-14 lg:px-8">
        <div className="md:col-span-7">
          <h1 className="fade-up display text-[2.75rem] sm:text-[3.5rem] lg:text-[4.75rem] xl:text-[5.75rem]">
            <span className="block">{t.hero.titleLine1}</span>
            <span className="mt-1 block">
              <span className="marker">{t.hero.titleLine2}</span>
            </span>
          </h1>
          <p className="fade-up mt-5 text-xl font-bold leading-snug sm:text-2xl" style={{ animationDelay: "60ms" }}>
            {t.hero.tagline}
          </p>
          <CtaButtons tone="dia" size="lg" className="fade-up mt-6" />
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-dia-ink-2 sm:text-lg">{t.hero.subtitle}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem] font-semibold">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-dia-wa" aria-hidden />
              {pick(locale, { es: "Abierto hoy", en: "Open today", pl: "Dziś otwarte" })} {BUSINESS.hoursShort}
            </span>
            <span aria-hidden className="text-dia-ink-2">·</span>
            <span className="text-dia-ink-2">{BUSINESS.address}</span>
          </p>
          <RatingBadge className="mt-3" />
        </div>

        <div className="relative md:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card border-2 border-dia-ink bg-dia-ink sm:aspect-[16/10] md:aspect-[4/5]">
            <Image
              src={HERO_LITE.exterior.src}
              alt={HERO_LITE.exterior.alt[locale]}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 92vw, 40vw"
              className="object-cover object-center"
            />
          </div>
          <div aria-hidden className="absolute -top-4 right-2 sm:-right-3 md:-left-10 md:right-auto md:top-auto md:-bottom-6">
            <UsedPriceLine />
          </div>
        </div>
      </div>
    </section>
  );
}
