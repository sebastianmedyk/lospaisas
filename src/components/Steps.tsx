"use client";

import { useLanguage } from "@/contexts/LanguageContext";

/** "How it works": three steps (copy: t.design.steps, docs-szkic/copy.md). */
export default function Steps() {
  const { t } = useLanguage();
  const s = t.design.steps;
  return (
    <section id="steps" aria-labelledby="steps-heading" className="dia-pad bg-dia-yellow text-dia-ink">
      <div className="container-site">
        <h2 id="steps-heading" className="h2-dia">
          {s.title}
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {s.items.map((step, i) => (
            <li key={step.title} className="rounded-card border-2 border-dia-ink bg-white p-5 sm:p-6">
              <span className="display block text-[3.5rem] leading-none" aria-hidden>
                {i + 1}
              </span>
              <h3 className="display mt-3 text-[1.75rem]">{step.title}</h3>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-dia-ink-2">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
