"use client";

import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";
import { locationPath } from "@/lib/routes";
import CtaButtons from "./CtaButtons";
import { ClockIcon, MapPinIcon, PhoneIcon } from "./Icons";

export default function Location() {
  const { t, locale } = useLanguage();

  return (
    <section id="location" aria-labelledby="location-heading" className="dia-pad bg-dia-paper text-dia-ink">
      <div className="container-site">
        <div className="mb-8 max-w-2xl">
          <h2 id="location-heading" className="h2-dia">
            {t.location.title}
          </h2>
          <p className="mt-4 text-dia-ink-2">{t.location.subtitle}</p>
          <p className="mt-2">
            <Link href={locationPath(locale)} className="link-dia inline-flex min-h-[44px] items-center">
              {t.location.pageLink}
            </Link>
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
          <div className="card-price flex flex-col gap-5 p-5 sm:p-6">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold text-dia-ink-2">
                <MapPinIcon className="h-5 w-5 text-dia-ink" />
                {t.location.addressLabel}
              </p>
              <p className="display mt-1 text-[1.75rem] sm:text-[2rem]">{BUSINESS.address}</p>
              <p className="mt-1 text-dia-ink-2">{t.location.servingNote}</p>
            </div>
            <div className="border-t border-dia-ink/15 pt-4">
              <p className="flex items-center gap-2 text-sm font-bold text-dia-ink-2">
                <ClockIcon className="h-5 w-5 text-dia-ink" />
                {t.location.hoursLabel}
              </p>
              <p className="mt-1 text-lg font-bold">{t.location.hoursValue}</p>
              <p className="mt-2 inline-block rounded-full bg-dia-yellow px-3 py-1 font-bold text-dia-ink">
                {t.location.sundayNote}
              </p>
            </div>
            <div className="border-t border-dia-ink/15 pt-4">
              <p className="flex items-center gap-2 text-sm font-bold text-dia-ink-2">
                <PhoneIcon className="h-5 w-5 text-dia-ink" />
                {t.location.phoneLabel}
              </p>
              <a href={BUSINESS.phoneTel} className="display inline-flex min-h-[44px] items-center text-[1.75rem] hover:underline">
                {BUSINESS.phoneDisplay}
              </a>
            </div>
            <CtaButtons tone="dia" />
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-dia inline-flex min-h-[44px] items-center self-start"
            >
              {t.location.directions}
            </a>
          </div>

          <div className="overflow-hidden rounded-card border-2 border-dia-ink bg-white">
            <iframe
              title={t.location.mapTitle}
              src={BUSINESS.mapsEmbed}
              className="h-[300px] w-full border-0 sm:h-[380px] lg:h-full lg:min-h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
