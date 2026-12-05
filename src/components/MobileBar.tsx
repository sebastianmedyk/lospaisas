"use client";

import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/** Sticky bottom action bar, mobile only: Call + WhatsApp pills. body has matching padding-bottom (globals.css). */
export default function MobileBar() {
  const { t } = useLanguage();
  return (
    <nav
      aria-label={t.hero.floatingCallAria}
      className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-2 gap-2 border-t border-dia-ink/15 bg-dia-paper/95 px-3 pt-2 backdrop-blur-md pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <a href={BUSINESS.phoneTel} className="pill-call min-h-[52px] px-3">
        <PhoneIcon className="h-5 w-5" />
        {t.nav.call}
      </a>
      <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="pill-wa min-h-[52px] px-3">
        <WhatsAppIcon className="h-5 w-5" />
        {t.nav.whatsapp}
      </a>
    </nav>
  );
}
