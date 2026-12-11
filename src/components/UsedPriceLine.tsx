"use client";

import { pick } from "@/lib/routes";
import { USED_TIRE_PRICE_FROM } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";

/** "Used Tires from $[CENA]". The one price line; value comes from USED_TIRE_PRICE_FROM. Production wording, rounded tag styling. */
export default function UsedPriceLine({ className = "" }: { className?: string }) {
  const { locale } = useLanguage();
  return (
    <p
      className={`display inline-block rounded-card border-2 border-brand-gold bg-brand-surface px-4 py-3 text-[1.5rem] leading-none text-brand-gold sm:text-[1.9rem] ${className}`}
    >
      <span className="border-b-4 border-brand-red pb-1">
        {pick(locale, { es: "Llantas usadas desde", en: "Used Tires from", pl: "Używane opony od" })} ${USED_TIRE_PRICE_FROM || pick(locale, { es: "[PRECIO]", en: "[CENA]", pl: "[CENA]" })}
      </span>
    </p>
  );
}
