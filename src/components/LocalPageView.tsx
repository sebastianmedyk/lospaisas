import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reviews from "@/components/Reviews";
import { BUSINESS } from "@/lib/constants";
import { getDictionary } from "@/lib/i18n";
import type { LocalPage } from "@/lib/local-pages";
import { breadcrumbJsonLd, faqPageJsonLd, newTireOffersJsonLd, pageServiceJsonLd } from "@/lib/seo";
import NewTireCatalog from "@/components/NewTireCatalog";
import { NEW_TIRES_EN_PATH } from "@/lib/new-tire-catalog";
import { galleryPath, homePath, pick, servicesPath } from "@/lib/routes";
import type { Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";
import PhotoStrip from "@/components/PhotoStrip";
import { rich } from "@/components/RichText";
import { SERVICE_PHOTOS, type Photo } from "@/lib/photos";
import { galleryPhoto } from "@/lib/gallery";
import PriceStrip from "@/components/PriceStrip";
import UsedPriceLine from "@/components/UsedPriceLine";

const USED_TIRES_EN_PATH = "/en/services/used-tires";

export default function LocalPageView({ page }: { page: LocalPage }) {
  const t = getDictionary(page.locale);
  const pageUrl = absoluteUrl(page.path);
  const sectionPath = servicesPath(page.locale);
  const isNewTires = page.kind === "service" && page.paths.en === NEW_TIRES_EN_PATH;
  const isUsedTires = page.kind === "service" && page.paths.en === USED_TIRES_EN_PATH;
  const servicePhotos = page.kind === "service" ? SERVICE_PHOTOS[page.paths.en] ?? [] : [];
  /* used-tires has no SERVICE_PHOTOS entry: use the real used-tire frames from the gallery */
  const usedPhotos = isUsedTires
    ? [galleryPhoto("used-tires-stacked-inside-shop"), galleryPhoto("used-tires-sizes-marked"), galleryPhoto("used-all-terrain-tires-yard")].filter(
        (p): p is Photo => Boolean(p),
      )
    : [];
  const heroPhoto = isUsedTires ? usedPhotos[0] : servicePhotos[0];
  const stripPhotos = isUsedTires ? usedPhotos.slice(1) : servicePhotos.slice(1);
  const crumbs = [
    { name: t.nav.home, url: absoluteUrl(homePath(page.locale)) },
    { name: t.nav.services, url: absoluteUrl(sectionPath) },
    ...(page.parentPath && page.parentLabel
      ? [{ name: page.parentLabel, url: absoluteUrl(page.parentPath) }]
      : []),
    { name: page.h1, url: pageUrl },
  ];

  return (
    <BlogShell locale={page.locale}>
      <JsonLd
        data={pageServiceJsonLd({
          name: page.serviceName,
          description: page.description,
          url: pageUrl,
          areaServed: page.areaServed,
          offers: isNewTires ? newTireOffersJsonLd(pageUrl) : undefined,
        })}
      />
      <JsonLd data={faqPageJsonLd(page.faqs)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <article className="dia">
        <PageHero
          tone="dia"
          locale={page.locale}
          crumbs={crumbs.map((crumb, index) => ({
            name: crumb.name,
            href:
              index < crumbs.length - 1
                ? crumb.url.replace(absoluteUrl(""), "") || "/"
                : undefined,
          }))}
          breadcrumbLabel={t.a11y.breadcrumb}
          eyebrow={page.eyebrow}
          title={page.h1}
          intro={page.intro.map((paragraph, index) => (
            <p key={index}>{rich(paragraph)}</p>
          ))}
          photo={heroPhoto}
          sticker={isUsedTires ? <UsedPriceLine /> : undefined}
          cta
        />

        {isUsedTires ? <PriceStrip /> : null}
        {isNewTires ? <NewTireCatalog locale={page.locale} /> : null}

        {page.sections.map((section, sectionIndex) => (
          <section
            key={section.heading}
            className={`dia-pad ${sectionIndex % 2 === 0 ? "bg-white" : "bg-dia-paper"} text-dia-ink`}
          >
            <div className="container-site max-w-3xl">
              <SectionHeading tone="dia" title={section.heading} />
              <div className="dia-prose mt-5 space-y-4 text-[1.0625rem] leading-relaxed">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{rich(paragraph)}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="card-price mt-6 space-y-3 p-5 sm:p-6">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex gap-3 text-[1.0625rem] leading-relaxed">
                      <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-dia-yellow text-xs font-bold text-dia-ink" aria-hidden>
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.nap ? <NapCard locale={page.locale} /> : null}
              {sectionIndex === 0 && stripPhotos.length > 0 ? (
                <div className="mt-8">
                  <PhotoStrip photos={stripPhotos} locale={page.locale} tone="dia" />
                  <p className="mt-3">
                    <Link href={galleryPath(page.locale)} className="link-dia inline-flex min-h-[44px] items-center">
                      {pick(page.locale, {
                        es: "Ver más fotos del taller →",
                        en: "See more photos of the shop →",
                        pl: "Zobacz więcej zdjęć warsztatu →",
                      })}
                    </Link>
                  </p>
                </div>
              ) : null}
            </div>
          </section>
        ))}

        <section className="dia-pad bg-white text-dia-ink" aria-labelledby="page-faq">
          <div className="container-site max-w-3xl">
            <SectionHeading tone="dia" id="page-faq" title={page.faqHeading} />
            <div className="mt-8 space-y-3">
              {page.faqs.map((faq) => (
                <div key={faq.question} className="card-dia bg-dia-paper p-5 sm:p-6">
                  <h3 className="display text-[1.6rem] leading-tight">{faq.question}</h3>
                  <p className="mt-3 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Reviews locale={page.locale} />

        <section className="dia-pad bg-white text-dia-ink" aria-labelledby="page-more">
          <div className="container-site max-w-3xl">
            <SectionHeading tone="dia" id="page-more" title={page.moreHeading} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {page.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="card-dia flex min-h-[56px] items-center justify-between gap-3 px-5 py-3 font-semibold text-dia-ink transition hover:border-2 hover:border-dia-ink hover:bg-dia-yellow"
                  >
                    {link.label}
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </BlogShell>
  );
}

function NapCard({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <address className="card-price mt-6 not-italic text-dia-ink p-5 sm:p-6">
      <p className="display text-[1.6rem]">{BUSINESS.name}</p>
      <p className="mt-3">{BUSINESS.address}</p>
      <p className="mt-2">
        <a href={BUSINESS.phoneTel} className="link-dia inline-flex min-h-[44px] items-center">
          {BUSINESS.phoneDisplay}
        </a>
      </p>
      <p className="mt-2">
        {t.location.hoursLabel}: {t.location.hoursValue}
      </p>
      <p className="mt-4 flex flex-wrap gap-x-5">
        <a
          href={BUSINESS.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-dia inline-flex min-h-[44px] items-center"
        >
          {t.location.getDirections}
        </a>
        <a
          href={BUSINESS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="link-dia inline-flex min-h-[44px] items-center"
        >
          {BUSINESS.instagramHandle}
        </a>
      </p>
    </address>
  );
}
