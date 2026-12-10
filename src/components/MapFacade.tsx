"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/constants";
import { MapPinIcon } from "@/components/Icons";
import type { Locale } from "@/lib/routes";

const SHOW_LABEL: Record<Locale, string> = {
  es: "Mostrar mapa",
  en: "Show map",
  pl: "Pokaż mapę",
};

/** Click-to-load Google Map: no third-party request until the visitor asks for it. */
export default function MapFacade({
  locale,
  title,
  className,
}: {
  locale: Locale;
  title: string;
  /** Height classes of the map area (same as the former iframe). */
  className: string;
}) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <iframe
        title={title}
        src={BUSINESS.mapsEmbed}
        className={`${className} w-full border-0`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div
      className={`${className} flex w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-neutral-900 via-neutral-800 to-black px-4 text-center`}
    >
      <MapPinIcon className="h-10 w-10 text-brand-gold" aria-hidden />
      <p className="text-sm font-semibold text-white/80">1114 S Military Trl</p>
      <button
        type="button"
        onClick={() => setActive(true)}
        className="inline-flex min-h-[44px] items-center justify-center bg-brand-gold px-6 text-sm font-bold uppercase tracking-wide text-black hover:brightness-110"
      >
        {SHOW_LABEL[locale]}
      </button>
    </div>
  );
}
