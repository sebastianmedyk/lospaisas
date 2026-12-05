"use client";

import { pick } from "@/lib/routes";
import { USED_TIRE_PRICE_FROM } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Red price sticker "Usadas desde $65". The one used-tire price; value comes from USED_TIRE_PRICE_FROM.
 * Decorative duplicate of the tagline, so screen readers get it once as plain text.
 */
export default function UsedPriceLine({ className = "", size = "lg" }: { className?: string; size?: "md" | "lg" }) {
  const { locale } = useLanguage();
  const price = USED_TIRE_PRICE_FROM ? `$${USED_TIRE_PRICE_FROM}` : pick(locale, { es: "[PRECIO]", en: "[CENA]", pl: "[CENA]" });
  const label = pick(locale, { es: "Usadas", en: "Used", pl: "Używane" });
  const from = pick(locale, { es: "desde", en: "from", pl: "od" });
  const lg = size === "lg";
  return (
    <p
      className={`sticker border-4 border-white ${lg ? "w-[8.5rem] sm:w-44" : "w-28"} ${className}`}
    >
      <span className={`font-bold uppercase tracking-wide ${lg ? "text-sm sm:text-base" : "text-xs"}`}>{label}</span>
      <span className={`font-semibold leading-none ${lg ? "text-sm sm:text-base" : "text-xs"}`}>{from}</span>
      <span className={`display leading-[0.9] ${lg ? "text-[3.1rem] sm:text-[4rem]" : "text-[2.4rem]"}`}>{price}</span>
    </p>
  );
}
