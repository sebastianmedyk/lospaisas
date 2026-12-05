"use client";

import Link from "next/link";
import Image from "next/image";
import { asThumb, type Photo } from "@/lib/photos";
import { galleryPhoto } from "@/lib/gallery";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick, serviceHref } from "@/lib/routes";

/* priceStrip order: used, new Cosmo, alignment -> serviceHref indexes 1, 0, 2 */
const HREF_INDEX = [1, 0, 2];
/* Real shop frames, none repeated elsewhere on home: used stock room, new passenger tires, new tires by size (alignment comes with 4 new) */
const PHOTO = [
  galleryPhoto("used-tires-storage-room"),
  galleryPhoto("new-passenger-tires-rack"),
  galleryPhoto("new-tires-rack-sizes-display"),
] as (Photo | undefined)[];

/** Three price tags (copy: t.design.priceStrip, docs-szkic/copy.md). Used price comes from USED_TIRE_PRICE_FROM via i18n. */
export default function PriceStrip() {
  const { t, locale } = useLanguage();
  return (
    <section
      aria-label={pick(locale, { es: "Precios", en: "Prices", pl: "Ceny" })}
      className="dia-pad dia-section"
    >
      <ul className="container-site grid gap-4 md:grid-cols-3">
        {t.design.priceStrip.map((item, i) => {
          const photo = PHOTO[i];
          return (
            <li key={item.label} className="max-w-none">
              <Link
                href={serviceHref(locale, HREF_INDEX[i])}
                className="card-price group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-dia-night"
              >
                {photo ? (
                  <span className="relative block aspect-[16/9] overflow-hidden border-b-2 border-dia-yellow bg-dia-ink">
                    <Image
                      src={asThumb(photo).src}
                      alt={photo.alt[locale]}
                      fill
                      sizes="(max-width: 768px) 92vw, 360px"
                      loading="lazy"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                ) : null}
                <span className="flex flex-1 flex-col p-6">
                  <span
                    className={`self-start rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wide ${
                      i === 2 ? "border-2 border-dia-yellow text-white" : "bg-dia-yellow text-dia-ink"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="mt-4 flex items-baseline gap-2">
                    {item.from ? <span className="text-lg font-semibold text-white/80">{item.from}</span> : null}
                    <span className={`display text-[3.5rem] leading-none sm:text-[4rem] ${i === 2 ? "" : "text-dia-yellow"}`}>
                      {i === 2 ? <span className="marker">{item.price}</span> : item.price}
                    </span>
                  </span>
                  <span className="mt-4 flex-1 text-[1.0625rem] leading-relaxed text-white/80">{item.text}</span>
                  <span className="mt-4 text-sm font-bold uppercase tracking-wide text-dia-yellow" aria-hidden>
                    {t.services.view} →
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
