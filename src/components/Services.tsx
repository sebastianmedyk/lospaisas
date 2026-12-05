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
    /* "Taller de Día" home section. Heading names the thing (tire services), no keyword stacking. */
    return (
      <section id="services" className="dia-pad bg-dia-paper text-dia-ink" aria-labelledby="services-heading">
        <div className="container-site">
          <SectionHeading
            id="services-heading"
            tone="dia"
            title={pick(locale, { es: "Servicios de llantas", en: "Tire services", pl: "Usługi przy oponach" })}
          />
          <div className="mt-8">
            <ServiceCards layout="list" />
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <Link href={servicesPath(locale)} className="pill-ghost self-start">
              {t.services.all}
            </Link>
            <p className="text-dia-ink-2">
              <Link href={cheapHubPath(locale)} className="link-dia inline-flex min-h-[44px] items-center">
                {pick(locale, {
                  en: "Cheapest tires near me",
                  es: "Las llantas más baratas",
                  pl: "Najtańsze opony w pobliżu",
                })}{" "}
                →
              </Link>{" "}
              {pick(locale, {
                en: `Used from $${USED_TIRE_PRICE_FROM}, new Cosmo from $120. Mounting and balancing included.`,
                es: `Usadas desde $${USED_TIRE_PRICE_FROM}, Cosmo nuevas desde $120. Montaje y balanceo incluidos.`,
                pl: `Używane od $${USED_TIRE_PRICE_FROM}, nowe Cosmo od $120. Montaż i wyważenie w cenie.`,
              })}
            </p>
          </div>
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
