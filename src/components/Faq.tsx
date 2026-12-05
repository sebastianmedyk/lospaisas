"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="dia-pad bg-white text-dia-ink" aria-labelledby="faq-heading">
      <div className="container-site">
        <div className="mx-auto mb-8 max-w-3xl">
          <h2 id="faq-heading" className="h2-dia">
            {t.faq.title}
          </h2>
          <p className="mt-4 text-dia-ink-2">{t.faq.subtitle}</p>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {t.faq.items.map((item) => (
            <details key={item.question} className="card-dia group bg-dia-paper open:border-2 open:border-dia-ink">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-start justify-between gap-3 px-5 py-4 text-[1.0625rem] font-bold text-dia-ink marker:content-none focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-ink [&::-webkit-details-marker]:hidden">
                <span className="text-left">{item.question}</span>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-dia-yellow text-xl leading-none text-dia-ink transition group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <div className="border-t border-dia-ink/15 px-5 py-4 leading-relaxed text-dia-ink">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
