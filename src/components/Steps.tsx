"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { galleryPhoto } from "@/lib/gallery";
import { asThumb, type Photo } from "@/lib/photos";

/* One real frame per step: park in front, the team at the new-tire rack, the mounting machine */
const STEP_PHOTOS = [
  galleryPhoto("tire-shop-parking-lot-s-military-trail"),
  galleryPhoto("team-member-new-tires-rack"),
  galleryPhoto("tire-mounting-machine-closeup"),
] as (Photo | undefined)[];

/** "How it works": three steps (copy: t.design.steps, docs-szkic/copy.md). */
export default function Steps() {
  const { t, locale } = useLanguage();
  const s = t.design.steps;
  return (
    <section id="steps" aria-labelledby="steps-heading" className="dia-pad bg-dia-yellow text-dia-ink">
      <div className="container-site">
        <h2 id="steps-heading" className="h2-dia">
          {s.title}
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {s.items.map((step, i) => {
            const photo = STEP_PHOTOS[i];
            return (
              <li key={step.title} className="flex max-w-none flex-col overflow-hidden rounded-card border-2 border-dia-ink bg-white">
                {photo ? (
                  <span className="relative block aspect-[16/9] border-b-2 border-dia-ink bg-dia-ink">
                    <Image
                      src={asThumb(photo).src}
                      alt={photo.alt[locale]}
                      fill
                      sizes="(max-width: 768px) 92vw, 360px"
                      loading="lazy"
                      className="object-cover"
                    />
                  </span>
                ) : null}
                <span className="flex flex-1 flex-col p-6">
                  <span className="flex items-baseline gap-3">
                    <span className="display text-[2.5rem] leading-none text-dia-red-text" aria-hidden>
                      {i + 1}
                    </span>
                    <h3 className="h3-dia">{step.title}</h3>
                  </span>
                  <p className="mt-3 text-[1.0625rem] leading-relaxed text-dia-ink-2">{step.text}</p>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
