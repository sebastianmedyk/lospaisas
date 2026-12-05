"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { galleryPath, pick } from "@/lib/routes";
import { GALLERY_STRIP, galleryFile } from "@/lib/gallery";
import PhotoStrip from "./PhotoStrip";

/** Homepage strip of real shop photos (lib/gallery.ts) + link to the full gallery. */
export default function GalleryStrip() {
  const { t, locale } = useLanguage();
  const photos = GALLERY_STRIP.map((g) => ({ src: galleryFile(g), width: g.width, height: g.height, alt: g.alt }));
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="dia-pad bg-dia-paper text-dia-ink">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="gallery-heading" className="h2-dia">
            {t.nav.gallery}
          </h2>
          <Link href={galleryPath(locale)} className="pill-ghost">
            {pick(locale, {
              es: "Ver más fotos del taller →",
              en: "See more photos of the shop →",
              pl: "Zobacz więcej zdjęć warsztatu →",
            })}
          </Link>
        </div>
        <PhotoStrip photos={photos} locale={locale} tone="dia" className="mt-8" />
      </div>
    </section>
  );
}
