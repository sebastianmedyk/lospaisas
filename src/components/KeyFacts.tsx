"use client";

import { blogPath, pick } from "@/lib/routes";
import Link from "next/link";
import Image from "next/image";
import { PHOTOS, asCard } from "@/lib/photos";
import { useLanguage } from "@/contexts/LanguageContext";
import { BUSINESS } from "@/lib/constants";
import { contactPath, locationPath } from "@/lib/routes";

export default function KeyFacts() {
  const { t, locale } = useLanguage();
  const blogHref = blogPath(locale);
  const kf = t.keyFacts;

  return (
    <section
      id="key-facts"
      className="dia-pad bg-dia-paper text-dia-ink"
      aria-labelledby="key-facts-heading"
    >
      <div className="container-site grid gap-10 lg:grid-cols-12">
       <div className="lg:col-span-7">
        <h2
          id="key-facts-heading"
          className="h2-dia"
        >
          {kf.title}
        </h2>

        <div className="card-price mt-8 p-6">
          <h3 className="h3-dia">
            {kf.aboutHeading}
          </h3>
          <p className="mt-3 leading-relaxed text-dia-ink">
            {kf.about}
          </p>
        </div>

        <div className="mt-4 space-y-4">
          {kf.blocks.map((block) => (
            <article
              key={block.question}
              className="card-price p-6"
            >
              <h3 className="h3-dia text-dia-ink">
                {block.question}
              </h3>
              <p className="mt-2 leading-relaxed text-dia-ink-2">
                {block.answer}
              </p>
            </article>
          ))}
        </div>

       </div>

       {/* Aside: real office frame + services and NAP, aligned to the same grid */}
       <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-dia-ink">
            <Image
              src={asCard(PHOTOS.office).src}
              alt={PHOTOS.office.alt[locale]}
              fill
              sizes="(max-width: 1024px) 92vw, 440px"
              loading="lazy"
              className="object-cover"
            />
          </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <h3 className="h3-dia">
              {kf.servicesHeading}
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-dia-ink marker:text-dia-ink">
              {kf.servicesBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="h3-dia">
              {kf.napHeading}
            </h3>
            <ul className="mt-3 space-y-1.5 text-dia-ink">
              <li>{BUSINESS.name}</li>
              <li>{BUSINESS.address}</li>
              <li>{BUSINESS.phoneDisplay}</li>
              <li>
                {pick(locale, {
                  es: `Abierto 7 días · ${BUSINESS.hours} (incluyendo domingo)`,
                  en: `Open 7 days · ${BUSINESS.hours} (including Sunday)`,
                  pl: `Otwarte 7 dni · ${BUSINESS.hours} (także w niedzielę)`,
                })}
              </li>
            </ul>
          </div>
        </div>

        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-0"
          aria-label={kf.linksLabel}
        >
          <span className="w-full font-bold text-dia-ink">
            {kf.linksLabel}
          </span>
          <a
            href="#services"
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.services}
          </a>
          <a
            href={locationPath(locale)}
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.location}
          </a>
          <a
            href={contactPath(locale)}
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.contact}
          </a>
          <a
            href="#faq"
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.faq}
          </a>
          <Link
            href={blogHref}
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.blog}
          </Link>
        </nav>
       </div>
      </div>
    </section>
  );
}
