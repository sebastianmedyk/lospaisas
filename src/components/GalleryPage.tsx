import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import SectionHeading from "@/components/SectionHeading";
import { rich } from "@/components/RichText";
import { GALLERY_COPY, GALLERY_ITEMS, galleryFile } from "@/lib/gallery";
import { galleryJsonLd } from "@/lib/gallery-seo";
import { getDictionary, type Locale } from "@/lib/i18n";
import { contactPath, galleryPath, homePath, locationPath, servicesPath } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export default function GalleryPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = GALLERY_COPY[locale];
  const pageUrl = absoluteUrl(galleryPath(locale));

  return (
    <BlogShell locale={locale}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, url: absoluteUrl(homePath(locale)) },
          { name: c.crumb, url: pageUrl },
        ])}
      />
      <JsonLd data={galleryJsonLd(locale)} />
      <PageHero
        locale={locale}
        crumbs={[{ name: t.nav.home, href: homePath(locale) }, { name: c.crumb }]}
        breadcrumbLabel={t.a11y.breadcrumb}
        title={c.h1}
        titleId="gallery-heading"
        intro={
          <>
            <p>{c.intro}</p>
            <p className="text-base">{c.intro2}</p>
          </>
        }
        cta
      />
      <section className="section-pad-after-hero border-b border-white/15" aria-labelledby="gallery-heading">
        <div className="container-site">
          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3" aria-label={c.gridLabel}>
            {GALLERY_ITEMS.map((item, index) => (
              <li key={item.base} className="mb-4 break-inside-avoid">
                <figure className="overflow-hidden border border-white/15 bg-black">
                  <a
                    href={galleryFile(item)}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${c.openFull}: ${item.title[locale]}`}
                    className="block"
                  >
                    {/* next/image is unoptimized on Cloudflare, so a plain <img> with a real srcset is lighter. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={galleryFile(item, 800)}
                      srcSet={`${galleryFile(item, 480)} 480w, ${galleryFile(item, 800)} 800w, ${galleryFile(item)} ${item.width}w`}
                      sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      alt={item.alt[locale]}
                      width={item.width}
                      height={item.height}
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      decoding="async"
                      className="h-auto w-full"
                    />
                  </a>
                  <figcaption className="border-t border-white/15 px-3 py-3 text-sm leading-snug text-white/80">
                    {item.caption[locale]}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section-pad border-b border-white/15" aria-labelledby="gallery-more">
        <div className="container-site max-w-3xl">
          <SectionHeading id="gallery-more" title={c.moreHeading} />
          <p className="mt-5 text-base leading-relaxed text-white/80">{rich(c.more)}</p>
          <p className="mt-4 text-sm text-white/70">
            <Link href={contactPath(locale)} className="font-semibold text-brand-gold underline-offset-4 hover:underline">
              {t.nav.contact}
            </Link>
            {" · "}
            <Link href={locationPath(locale)} className="font-semibold text-brand-gold underline-offset-4 hover:underline">
              {t.nav.location}
            </Link>
            {" · "}
            <Link href={servicesPath(locale)} className="font-semibold text-brand-gold underline-offset-4 hover:underline">
              {t.nav.services}
            </Link>
          </p>
        </div>
      </section>
    </BlogShell>
  );
}
