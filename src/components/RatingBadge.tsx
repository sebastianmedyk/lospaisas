"use client";

import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";
import { StarIcon } from "./Icons";

/** Google rating line (plain text, no schema). Numbers only from BUSINESS (src/data/reviews.json). */
export default function RatingBadge({ className = "" }: { className?: string }) {
  const { t, locale } = useLanguage();
  const rating = locale === "pl" ? BUSINESS.ratingValuePl : BUSINESS.ratingValue;
  return (
    <a
      href={BUSINESS.reviewsListUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full text-dia-ink underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-ink ${className}`}
      aria-label={`${t.hero.statRatingLabel} ${rating}, ${BUSINESS.reviewCount} ${t.hero.statReviewsLabel}`}
    >
      <span className="flex gap-0.5 rounded-full bg-dia-yellow px-2 py-1 text-dia-ink" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} className="h-4 w-4" />
        ))}
      </span>
      <span className="font-bold">{rating}</span>
      <span className="text-[0.95rem] text-dia-ink-2">
        Google · {BUSINESS.reviewCount} {t.hero.statReviewsLabel.toLowerCase()}
      </span>
    </a>
  );
}
