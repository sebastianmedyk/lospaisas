"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { USED_TIRE_PRICE_FROM } from "@/lib/constants";
import { cheapHubPath, pick, servicesPath } from "@/lib/routes";
import SectionHeading from "./SectionHeading";
import ServiceCards, { type ServiceLayout } from "./ServiceCards";

export default function Services({ layout = "default" }: { layout?: ServiceLayout }) {
  const { t, locale } = useLanguage();

  if (layout === "list") {
    /* "Taller de Día" home section */
    return (
      <section id="services" className="dia-pad bg-white text-dia-ink" aria-labelledby="services-heading">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading id="services-heading" tone="dia" title={t.services.title} />
            <Link href={servicesPath(locale)} className="pill-ghost">
              {t.services.all}
            </Link>
          </div>
          <div className="mt-8">
            <ServiceCards layout="list" />
          </div>
          <Link
            href={cheapHubPath(locale)}
            className="group mt-6 flex items-center justify-between gap-4 rounded-card border-2 border-dia-ink bg-dia-paper p-5 transition hover:bg-dia-yellow focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-ink sm:p-6"
          >
            <span>
              <span className="display block text-[1.75rem] sm:text-[2.25rem]">
                {pick(locale, {
                  en: "Cheapest tires near me",
                  es: "Las llantas más baratas",
                  pl: "Najtańsze opony w pobliżu",
                })}
              </span>
              <span className="mt-1 block text-dia-ink-2">
                {pick(locale, {
                  en: `Used from $${USED_TIRE_PRICE_FROM}, new Cosmo from $120. Mounting and balancing included.`,
                  es: `Usadas desde $${USED_TIRE_PRICE_FROM}, Cosmo nuevas desde $120. Montaje y balanceo incluidos.`,
                  pl: `Używane od $${USED_TIRE_PRICE_FROM}, nowe Cosmo od $120. Montaż i wyważenie w cenie.`,
                })}
              </span>
            </span>
            <span aria-hidden className="display text-[2.5rem] leading-none">→</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="section-pad relative border-b border-white/15" aria-labelledby="services-heading">
      <div className="container-site relative">
        <SectionHeading id="services-heading" label={t.nav.services} title={t.services.title} />
        <div className="mt-10">
          <ServiceCards layout={layout} />
        </div>
        <p className="mt-10">
          <Link
            href={servicesPath(locale)}
            className="btn-gold min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            {t.services.all}
          </Link>
        </p>
      </div>
    </section>
  );
}
