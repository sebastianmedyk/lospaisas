import type { Metadata } from "next";
import { headers } from "next/headers";
import RootDocument from "@/components/RootDocument";
import NotFoundView, { NOT_FOUND_TITLE } from "@/components/NotFoundView";
import type { Locale } from "@/lib/routes";

export { viewport } from "@/components/RootDocument";

/*
 * Every unmatched URL (all three language trees) and every unknown dynamic param
 * (dynamicParams = false) ends up here with HTTP 404. The app has one root layout per
 * language, so Next cannot render per-group not-found.tsx files: it falls back to the
 * bare __next_error__ shell. This file owns <html lang> and the full server-rendered view.
 * The language comes from src/middleware.ts (x-lps-locale); default is ES.
 */

const DESCRIPTION: Record<Locale, string> = {
  es: "No encontramos esa página. Vuelve al inicio, a los servicios de llantas o a contacto. Los Paisas Tires Shop, West Palm Beach.",
  en: "We could not find that page. Go back to the home page, tire services or contact. Los Paisas Tires Shop, West Palm Beach.",
  pl: "Nie znaleźliśmy tej strony. Wróć na stronę główną, do usług oponiarskich lub kontaktu. Los Paisas Tires Shop, West Palm Beach.",
};

async function currentLocale(): Promise<Locale> {
  const v = (await headers()).get("x-lps-locale");
  return v === "en" || v === "pl" ? v : "es";
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const title = `${NOT_FOUND_TITLE[locale]} | Los Paisas Tires Shop`;
  return {
    title: { absolute: title },
    description: DESCRIPTION[locale],
    // No `robots` here: Next.js itself emits <meta name="robots" content="noindex"> for every
    // 404 response. Setting it again produced a duplicate robots tag (noindex + noindex, nofollow).
    openGraph: null,
    twitter: null,
  };
}

export default async function GlobalNotFound() {
  const locale = await currentLocale();
  return (
    <RootDocument locale={locale}>
      <NotFoundView locale={locale} />
    </RootDocument>
  );
}
