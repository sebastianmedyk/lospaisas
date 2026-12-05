"use client";

import { pick } from "@/lib/routes";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";
import CtaButtons from "./CtaButtons";
import Reveal from "./Reveal";

/** Closing call-to-action, last section above the footer on every inner page. Yellow "marker" band, ink text. */
export default function CtaBand() {
  const { t, locale } = useLanguage();
  return (
    <section
      className="dia-pad bg-dia-yellow text-dia-ink"
      aria-label={pick(locale, { es: "Contacto rápido", en: "Quick contact", pl: "Szybki kontakt" })}
    >
      <Reveal className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="display text-[2.5rem] sm:text-[3.25rem]">
              {pick(locale, { es: "¿Necesitas llantas hoy?", en: "Need tires today?", pl: "Potrzebujesz opon dziś?" })}
            </p>
            <p className="mt-3 text-dia-ink">
              <a href={BUSINESS.phoneTel} className="font-bold underline underline-offset-4">
                {BUSINESS.phoneDisplay}
              </a>{" "}
              · {t.location.hoursNap} · {BUSINESS.address}
            </p>
          </div>
          <CtaButtons tone="dia" size="lg" className="lg:max-w-xl" />
        </div>
      </Reveal>
    </section>
  );
}
