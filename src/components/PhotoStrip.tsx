import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { asThumb, type Photo } from "@/lib/photos";

/**
 * Grid of real shop photos (480px copies). tone "dia" = rounded, even photo grid, 2/3 columns, no card chrome
 * ("Taller de Día" sketch); tone "dark" = previous look for pages outside the sketch.
 */
export default function PhotoStrip({
  photos,
  locale,
  className = "",
  tone = "dark",
}: {
  photos: Photo[];
  locale: Locale;
  className?: string;
  tone?: "dark" | "dia";
}) {
  if (!photos.length) return null;
  const dia = tone === "dia";
  const cols = dia
    ? photos.length === 1
      ? "grid-cols-1 max-w-md"
      : photos.length <= 3
        ? "grid-cols-2 sm:grid-cols-3"
        : "grid-cols-2 sm:grid-cols-3"
    : photos.length === 1
      ? "grid-cols-1 max-w-sm"
      : "grid-cols-2 max-w-2xl";
  const figure = dia
    ? "overflow-hidden rounded-card bg-dia-ink"
    : "overflow-hidden rounded-none border border-white/15 bg-black";
  return (
    <div className={`grid gap-3 ${cols} ${className}`}>
      {photos.map((raw) => {
        const p = asThumb(raw);
        return (
          <figure key={p.src} className={figure}>
            <Image
              src={p.src}
              alt={p.alt[locale]}
              width={p.width}
              height={p.height}
              sizes={dia ? "(max-width: 640px) 50vw, 380px" : "(max-width: 640px) 50vw, 340px"}
              loading="lazy"
              className={`h-auto w-full object-cover ${dia ? "aspect-[4/3]" : "aspect-[3/4]"}`}
            />
          </figure>
        );
      })}
    </div>
  );
}
