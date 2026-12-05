"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick, serviceHref } from "@/lib/routes";

/* priceStrip order: used, new Cosmo, alignment -> serviceHref indexes 1, 0, 2 */
const HREF_INDEX = [1, 0, 2];

/** Three price tags (copy: t.design.priceStrip, docs-szkic/copy.md). Used price comes from USED_TIRE_PRICE_FROM via i18n. */
export default function PriceStrip() {
  const { t, locale } = useLanguage();
  return (
    <section
      aria-label={pick(locale, { es: "Precios", en: "Prices", pl: "Ceny" })}
      className="bg-dia-paper px-4 pb-14 text-dia-ink sm:px-6 sm:pb-20 lg:px-8"
    >
      <ul className="container-site grid gap-4 md:grid-cols-3">
        {t.design.priceStrip.map((item, i) => (
          <li key={item.label}>
            <Link
              href={serviceHref(locale, HREF_INDEX[i])}
              className="card-price group flex h-full flex-col p-5 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-ink focus-visible:ring-offset-2 sm:p-6"
            >
              <span
                className={`self-start rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wide ${
                  i === 0 ? "bg-dia-red text-white" : i === 1 ? "bg-dia-yellow text-dia-ink" : "border-2 border-dia-ink text-dia-ink"
                }`}
              >
                {item.label}
              </span>
              <span className="mt-4 flex items-baseline gap-2">
                {item.from ? <span className="text-lg font-semibold text-dia-ink-2">{item.from}</span> : null}
                <span className={`display text-[4rem] leading-none sm:text-[4.5rem] ${i === 0 ? "text-dia-red" : ""}`}>
                  {i === 2 ? <span className="marker">{item.price}</span> : item.price}
                </span>
              </span>
              <span className="mt-3 flex-1 text-[1.0625rem] leading-relaxed text-dia-ink-2">{item.text}</span>
              <span className="mt-4 text-sm font-bold uppercase tracking-wide text-dia-ink" aria-hidden>
                {t.services.view} →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
