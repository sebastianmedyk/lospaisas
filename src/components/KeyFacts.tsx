"use client";

import { blogPath, pick } from "@/lib/routes";
import Link from "next/link";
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
      className="dia-pad bg-white text-dia-ink"
      aria-labelledby="key-facts-heading"
    >
      <div className="container-site relative max-w-3xl">
        <h2
          id="key-facts-heading"
          className="h2-dia"
        >
          {kf.title}
        </h2>

        <div className="card-price mt-8 bg-dia-paper p-5 sm:p-6">
          <h3 className="display text-[1.6rem]">
            {kf.aboutHeading}
          </h3>
          <p className="mt-3 leading-relaxed text-dia-ink">
            {kf.about}
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {kf.blocks.map((block) => (
            <article
              key={block.question}
              className="border-l-4 border-dia-yellow pl-4"
            >
              <h3 className="text-lg font-bold text-dia-ink">
                {block.question}
              </h3>
              <p className="mt-2 leading-relaxed text-dia-ink-2">
                {block.answer}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="display text-[1.4rem]">
              {kf.servicesHeading}
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-dia-ink marker:text-dia-ink">
              {kf.servicesBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="display text-[1.4rem]">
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
          className="mt-8 flex flex-wrap gap-x-3 gap-y-0"
          aria-label={kf.linksLabel}
        >
          <span className="w-full text-sm font-bold text-dia-ink-2 sm:mr-1 sm:w-auto">
            {kf.linksLabel}
          </span>
          <a
            href="#services"
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.services}
          </a>
          <span className="self-center text-dia-ink-2" aria-hidden>
            ·
          </span>
          <a
            href={locationPath(locale)}
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.location}
          </a>
          <span className="self-center text-dia-ink-2" aria-hidden>
            ·
          </span>
          <a
            href={contactPath(locale)}
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.contact}
          </a>
          <span className="self-center text-dia-ink-2" aria-hidden>
            ·
          </span>
          <a
            href="#faq"
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.faq}
          </a>
          <span className="self-center text-dia-ink-2" aria-hidden>
            ·
          </span>
          <Link
            href={blogHref}
            className="link-dia inline-flex min-h-[44px] items-center"
          >
            {t.nav.blog}
          </Link>
        </nav>
      </div>
    </section>
  );
}
