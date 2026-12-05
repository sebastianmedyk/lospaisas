import type { Locale } from "@/lib/i18n";
import { BUSINESS } from "@/lib/constants";
import { REVIEW_QUOTES } from "@/lib/reviews";
import { pick } from "@/lib/routes";
import Image from "next/image";
import { PHOTOS, asCard } from "@/lib/photos";
import SectionHeading from "./SectionHeading";

type Quote = (typeof REVIEW_QUOTES)[number];
export type ReviewsLayout = "grid" | "featured" | "scroll" | "columns";

function QuoteCard({ q, locale, large = false, className = "" }: { q: Quote; locale: Locale; large?: boolean; className?: string }) {
  return (
    <figure
      className={`card-dia flex h-full flex-col p-6 ${large ? "border-2 border-dia-ink sm:p-8" : ""} ${className}`}
      lang={q.locale}
    >
      <p
        className="self-start rounded-full bg-dia-yellow px-2.5 py-1 text-base leading-none tracking-[0.15em] text-dia-ink"
        aria-label={pick(locale, { es: `${q.stars} de 5 estrellas`, en: `${q.stars} out of 5 stars`, pl: `${q.stars} na 5 gwiazdek` })}
      >
        {"★".repeat(q.stars)}
        <span className="text-dia-ink/30">{"★".repeat(5 - q.stars)}</span>
      </p>
      <blockquote
        className={`mt-3 flex-1 whitespace-pre-wrap text-dia-ink ${large ? "text-xl font-semibold leading-snug sm:text-2xl" : ""}`}
      >
        &ldquo;{q.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-4 border-t border-dia-ink/15 pt-3">
        <span className="block font-bold text-dia-ink">{q.author}</span>
        <span className="mt-1 block text-sm text-dia-ink-2">
          <span className="font-semibold text-dia-red-text">{pick(locale, { es: "Reseña de Google", en: "Google review", pl: "Opinia z Google" })}</span> · {q.date}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Reviews section. Quotes come only from src/lib/reviews.ts (real, approved
 * Google reviews). With an empty list no quote slots render. No
 * aggregateRating/Review schema on purpose (self-serving reviews).
 * Layouts: grid (default), featured (one large + rest), scroll (swipe row), columns (staggered).
 */
export default function Reviews({ locale, layout = "grid" }: { locale: Locale; layout?: ReviewsLayout }) {
  // PL has no Polish reviews: show the English ones untranslated, with a note.
  const quoteLocale = locale === "pl" ? "en" : locale;
  const quotes = REVIEW_QUOTES.filter((q) => q.locale === quoteLocale && q.quote.trim() && q.author.trim());
  const key = (q: Quote) => `${q.author}-${q.date}`;
  const [first, ...rest] = quotes;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="dia-pad bg-dia-paper text-dia-ink"
    >
      <div className="container-site">
        <SectionHeading
          id="reviews-heading"
          tone="dia"
          title={pick(locale, { es: "Lo que dicen en Google", en: "What drivers say on Google", pl: "Co piszą kierowcy w Google" })}
        >
          <p className="mt-4 text-dia-ink-2">
            {pick(locale, {
              es: "Algunas opiniones de nuestros clientes en Google:",
              en: "A few things customers wrote on Google:",
              pl: "Kilka opinii naszych klientów z Google:",
            })}
          </p>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="display text-[3.5rem] leading-none">
              {locale === "pl" ? BUSINESS.ratingValuePl : BUSINESS.ratingValue}
            </span>
            <span className="rounded-full bg-dia-yellow px-2.5 py-1 text-lg leading-none tracking-[0.15em] text-dia-ink" aria-hidden>
              {"★".repeat(Math.round(Number(BUSINESS.ratingValue)))}
              <span className="text-dia-ink/30">{"★".repeat(5 - Math.round(Number(BUSINESS.ratingValue)))}</span>
            </span>
            <span className="font-semibold text-dia-ink-2">
              {pick(locale, {
                es: `${BUSINESS.reviewCount} reseñas en Google`,
                en: `${BUSINESS.reviewCount} Google reviews`,
                pl: `${BUSINESS.reviewCount} opinii w Google`,
              })}
            </span>
          </p>
          {locale === "pl" ? (
            <p className="mt-2 text-sm font-semibold text-dia-ink-2">Opinie klientów z Google (oryginalny język)</p>
          ) : null}
        </SectionHeading>

        {quotes.length > 0 && layout === "grid" && (
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quotes.map((q) => (
              <li key={key(q)} className="max-w-none">
                <QuoteCard q={q} locale={locale} />
              </li>
            ))}
          </ul>
        )}

        {quotes.length > 0 && layout === "featured" && (
          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            {/* Real storefront photo carries the section; the lead quote sits beside it, the rest below */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-dia-ink lg:col-span-5 lg:aspect-auto">
              <Image
                src={asCard(PHOTOS.storefront).src}
                alt={PHOTOS.storefront.alt[locale]}
                fill
                sizes="(max-width: 1024px) 92vw, 460px"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <QuoteCard q={first} locale={locale} large />
            </div>
            <ul className="grid items-start gap-4 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-3">
              {rest.map((q) => (
                <li key={key(q)} className="max-w-none">
                  <QuoteCard q={q} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {quotes.length > 0 && layout === "scroll" && (
          <ul
            className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
            tabIndex={0}
            aria-label={pick(locale, { es: "Opiniones, desliza para ver más", en: "Reviews, swipe for more", pl: "Opinie, przesuń, aby zobaczyć więcej" })}
          >
            {quotes.map((q) => (
              <li key={key(q)} className="w-[85%] shrink-0 snap-start sm:w-[380px]">
                <QuoteCard q={q} locale={locale} />
              </li>
            ))}
          </ul>
        )}

        {quotes.length > 0 && layout === "columns" && (
          <ul className="mt-10 gap-4 md:columns-2">
            {quotes.map((q, i) => (
              <li key={key(q)} className={`mb-4 break-inside-avoid ${i % 2 ? "md:mt-10" : ""}`}>
                <QuoteCard q={q} locale={locale} />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={BUSINESS.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-ghost w-full sm:w-auto"
          >
            {pick(locale, { es: "Déjenos su reseña en Google", en: "Leave us a Google review", pl: "Zostaw opinię w Google" })}
          </a>
          <a
            href={BUSINESS.reviewsListUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-ghost w-full sm:w-auto"
          >
            {pick(locale, { es: `Ver reseñas en Google (${BUSINESS.ratingValue} ★, ${BUSINESS.reviewCount})`, en: `See Google reviews (${BUSINESS.ratingValue} ★, ${BUSINESS.reviewCount})`, pl: `Zobacz opinie w Google (${BUSINESS.ratingValuePl} ★, ${BUSINESS.reviewCount})` })}
          </a>
        </div>
      </div>
    </section>
  );
}
