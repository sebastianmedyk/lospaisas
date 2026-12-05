import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { PHOTOS, asCard, type Photo } from "@/lib/photos";
import type { Locale } from "@/lib/i18n";
import CtaButtons from "./CtaButtons";

export type Crumb = { name: string; href?: string };

/**
 * Hero for every inner page (service, blog, location, contact, listings).
 * Same look as the home hero, compact: dim shop photo, breadcrumb, label, bold H1.
 */
export default function PageHero({
  crumbs,
  breadcrumbLabel,
  eyebrow,
  title,
  titleId,
  intro,
  meta,
  extra,
  cta = false,
  locale = "es",
  tone = "dark",
  photo,
  sticker,
}: {
  crumbs: Crumb[];
  breadcrumbLabel: string;
  eyebrow?: string;
  title: string;
  titleId?: string;
  intro?: ReactNode;
  meta?: ReactNode;
  extra?: ReactNode;
  cta?: boolean;
  locale?: Locale;
  /** "dia" = Taller de Día sketch: paper background, two columns with a real photo. */
  tone?: "dark" | "dia";
  photo?: Photo;
  /** Decorative element pinned to the photo (e.g. the red price sticker). */
  sticker?: ReactNode;
}) {
  if (tone === "dia") {
    const img = asCard(photo ?? PHOTOS.storefront);
    return (
      <header className="bg-dia-paper text-dia-ink">
        <div className="container-site grid gap-8 px-4 pb-12 pt-5 sm:px-6 sm:pt-8 md:grid-cols-12 md:items-center md:gap-10 md:pb-16 lg:px-8">
          <div className="md:col-span-7">
            <nav className="mb-4 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-dia-ink-2" aria-label={breadcrumbLabel}>
              {crumbs.map((crumb, index) => (
                <span key={`${crumb.name}-${index}`} className="inline-flex items-center gap-2">
                  {index > 0 ? <span aria-hidden>/</span> : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">
                      {crumb.name}
                    </Link>
                  ) : (
                    <span className="text-dia-ink">{crumb.name}</span>
                  )}
                </span>
              ))}
            </nav>
            {meta ? <div className="mb-4">{meta}</div> : null}
            <h1 id={titleId} className="fade-up display text-[2.6rem] sm:text-[3.25rem] lg:text-[4.25rem]">
              {title}
            </h1>
            {eyebrow ? <p className="mt-3 text-lg font-bold">{eyebrow}</p> : null}
            {cta ? <CtaButtons tone="dia" size="lg" className="mt-6" /> : null}
            {intro ? (
              <div className="dia-prose mt-6 max-w-2xl space-y-3 text-[1.0625rem] leading-relaxed sm:text-lg">{intro}</div>
            ) : null}
            {extra ? <div className="mt-4">{extra}</div> : null}
          </div>
          <div className="relative md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card border-2 border-dia-ink bg-dia-ink md:aspect-[4/5]">
              <Image
                src={img.src}
                alt={img.alt[locale]}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 92vw, 40vw"
                className="object-cover"
              />
            </div>
            {sticker ? (
              <div aria-hidden className="absolute -top-4 right-2 md:-left-10 md:right-auto md:top-auto md:-bottom-6">
                {sticker}
              </div>
            ) : null}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="relative isolate overflow-hidden border-b border-white/15 bg-brand-bg">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Image
          src={asCard(PHOTOS.storefront).src}
          alt={PHOTOS.storefront.alt[locale]}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[60%_center] opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/90 to-brand-bg/60" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-brand-red via-brand-gold to-transparent" />
      </div>
      <div className="container-site px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9">
        <div className="max-w-3xl">
          <nav
            className="fade-up mb-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/50"
            aria-label={breadcrumbLabel}
          >
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.name}-${index}`} className="inline-flex items-center gap-2">
                {index > 0 ? <span aria-hidden>/</span> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition hover:text-brand-gold">
                    {crumb.name}
                  </Link>
                ) : (
                  <span className="text-white/80">{crumb.name}</span>
                )}
              </span>
            ))}
          </nav>

          {eyebrow ? <p className="section-label fade-up mb-3">{eyebrow}</p> : null}
          {meta ? <div className="fade-up mb-4">{meta}</div> : null}
          <h1
            id={titleId}
            className="fade-up headline text-[2.2rem] font-bold leading-[0.92] tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            {title}
          </h1>
          <span className="accent-rule accent-rule-lg" aria-hidden />
          {intro ? (
            <div
              className="fade-up mt-4 space-y-3 text-base leading-relaxed text-white/80 sm:text-lg"
              style={{ animationDelay: "140ms" }}
            >
              {intro}
            </div>
          ) : null}
          {extra ? <div className="mt-4">{extra}</div> : null}
          {cta ? (
            <div className="fade-up mt-5" style={{ animationDelay: "200ms" }}>
              <CtaButtons whatsapp />
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
