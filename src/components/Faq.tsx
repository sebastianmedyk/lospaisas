"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { galleryPhoto } from "@/lib/gallery";
import { asCard } from "@/lib/photos";

/* Real frame: a patch going in from the inside of the tire (the most common question is a flat) */
const FAQ_PHOTO = galleryPhoto("tire-patch-repair-inside-tire");

export default function Faq() {
  const { t, locale } = useLanguage();

  return (
    <section id="faq" className="dia-pad bg-white text-dia-ink" aria-labelledby="faq-heading">
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 id="faq-heading" className="h2-dia">
            {t.faq.title}
          </h2>
          <p className="mt-4 text-dia-ink-2">{t.faq.subtitle}</p>
          {FAQ_PHOTO ? (
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-card bg-dia-ink lg:block">
              <Image
                src={asCard(FAQ_PHOTO).src}
                alt={FAQ_PHOTO.alt[locale]}
                fill
                sizes="440px"
                loading="lazy"
                className="object-cover"
              />
            </div>
          ) : null}
        </div>

        <div className="space-y-3 lg:col-span-7">
          {t.faq.items.map((item) => (
            <details key={item.question} className="card-dia group bg-dia-paper open:border-2 open:border-dia-ink">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-start justify-between gap-4 px-6 py-4 text-[1.0625rem] font-bold text-dia-ink marker:content-none focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-ink [&::-webkit-details-marker]:hidden">
                <span className="text-left">{item.question}</span>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-dia-yellow text-xl leading-none text-dia-ink transition group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <div className="border-t border-dia-ink/15 px-6 py-4 leading-relaxed text-dia-ink">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
