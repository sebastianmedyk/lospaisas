"use client";

import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

/**
 * Call + WhatsApp + Directions. Shared by hero, page heroes and CTA band.
 * tone "dia" (Taller de Día sketch): black pill = call, green pill = WhatsApp, white outlined pill = directions.
 * tone "dark": the previous look, kept for pages outside the sketch.
 */
export default function CtaButtons({
  size = "md",
  whatsapp = false,
  directions = true,
  tone = "dark",
  className = "",
}: {
  size?: "md" | "lg";
  whatsapp?: boolean;
  directions?: boolean;
  tone?: "dark" | "dia";
  className?: string;
}) {
  const { t } = useLanguage();
  const lg = size === "lg";

  if (tone === "dia") {
    return (
      <div className={`grid grid-cols-2 gap-3 sm:flex sm:flex-wrap ${className}`}>
        <a href={BUSINESS.phoneTel} className={`pill-call col-span-2 ${lg ? "min-h-[56px] text-[1.05rem]" : ""}`}>
          <PhoneIcon className="h-5 w-5 shrink-0" />
          <span>
            {t.hero.ctaCall} <span className="whitespace-nowrap font-semibold text-white/80">{BUSINESS.phoneDisplay}</span>
          </span>
        </a>
        <a
          href={BUSINESS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`pill-wa px-4 ${lg ? "min-h-[56px]" : ""} ${directions ? "" : "col-span-2"}`}
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          {t.hero.ctaWhatsApp}
        </a>
        {directions ? (
          <a
            href={BUSINESS.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`pill-ghost px-4 ${lg ? "min-h-[56px]" : ""}`}
          >
            <MapPinIcon className="h-5 w-5 shrink-0" />
            {t.hero.ctaDirections}
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap ${className}`}>
      <a
        href={BUSINESS.phoneTel}
        className={`btn-gold !border-brand-gold !bg-brand-gold !text-brand-bg hover:!bg-white min-h-[56px] ${lg ? "!py-4 !text-base min-[420px]:min-w-[200px]" : ""}`}
      >
        <PhoneIcon className={lg ? "h-5 w-5" : "h-4 w-4"} />
        {t.hero.ctaCall}
      </a>
      {directions ? (
        <a
          href={BUSINESS.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-outline !border-white/40 !bg-black/40 !text-white min-h-[56px] ${lg ? "!py-4 !text-base min-[420px]:min-w-[200px]" : ""}`}
        >
          <MapPinIcon className={lg ? "h-5 w-5" : "h-4 w-4"} />
          {t.hero.ctaDirections}
        </a>
      ) : null}
      {whatsapp ? (
        <a
          href={BUSINESS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-quiet min-h-[56px]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {t.hero.ctaWhatsApp}
        </a>
      ) : null}
    </div>
  );
}
