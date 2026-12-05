"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Locale } from "@/lib/i18n";
import { LOCALES, alternatePath } from "@/lib/routes";

export default function LanguageToggle({ liveLocales }: { liveLocales?: Locale[] } = {}) {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname() || "/";
  const router = useRouter();

  const options: Locale[] = liveLocales?.length ? LOCALES.filter((l) => liveLocales.includes(l)) : LOCALES;

  function switchTo(code: Locale) {
    setLocale(code);
    const nextPath = alternatePath(pathname, code);
    if (code !== locale && nextPath !== pathname) {
      router.push(nextPath);
    }
  }

  return (
    <div
      className="inline-flex rounded-full border-2 border-white/25 bg-transparent"
      role="group"
      aria-label={t.a11y.language}
    >
      {options.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchTo(code)}
            className={`min-h-[44px] min-w-[44px] rounded-full px-2 text-xs font-bold uppercase tracking-wide transition focus:outline-none focus-visible:ring-2 focus-visible:ring-dia-yellow ${
              active ? "bg-dia-yellow text-dia-ink" : "text-white hover:bg-white/10"
            }`}
            aria-pressed={active}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
