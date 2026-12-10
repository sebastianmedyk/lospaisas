import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import { BUSINESS } from "@/lib/constants";
import type { Locale } from "@/lib/routes";

export const NOT_FOUND_TITLE: Record<Locale, string> = {
  es: "Página no encontrada",
  en: "Page not found",
  pl: "Nie znaleziono strony",
};

const COPY: Record<
  Locale,
  { heading: string; text: string; linksLabel: string; links: { label: string; href: string }[]; call: string }
> = {
  es: {
    heading: "No encontramos esa página",
    text: "Puede que el enlace esté mal escrito o que la página ya no exista. Mientras tanto, estamos abiertos todos los días de 8:00 AM a 7:00 PM en 1114 S Military Trl, West Palm Beach. Llama al (561) 429-4041 o escríbenos por WhatsApp con la medida de tu llanta.",
    linksLabel: "Mejor ve a:",
    links: [
      { label: "Inicio", href: "/" },
      { label: "Servicios de llantas", href: "/servicios" },
      { label: "Contacto", href: "/contacto" },
      { label: "Llantas usadas desde $65", href: "/servicios/llantas-usadas" },
    ],
    call: "Llamar al (561) 429-4041",
  },
  en: {
    heading: "We could not find that page",
    text: "The link may be misspelled, or the page may no longer exist. In the meantime, we are open every day from 8:00 AM to 7:00 PM at 1114 S Military Trl, West Palm Beach. Call (561) 429-4041 or send your tire size on WhatsApp.",
    linksLabel: "Try one of these:",
    links: [
      { label: "Home", href: "/en" },
      { label: "Tire services", href: "/en/services" },
      { label: "Contact", href: "/en/contact" },
      { label: "Used tires from $65", href: "/en/services/used-tires" },
    ],
    call: "Call (561) 429-4041",
  },
  pl: {
    heading: "Nie znaleźliśmy tej strony",
    text: "Link może być błędnie wpisany albo strona już nie istnieje. W międzyczasie jesteśmy czynni codziennie od 8:00 AM do 7:00 PM pod adresem 1114 S Military Trl, West Palm Beach. Zadzwoń pod (561) 429-4041 albo wyślij rozmiar opony na WhatsApp.",
    linksLabel: "Zajrzyj tutaj:",
    links: [
      { label: "Strona główna", href: "/pl" },
      { label: "Usługi oponiarskie", href: "/pl/uslugi" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Używane opony od $65", href: "/pl/uslugi/uzywane-opony" },
    ],
    call: "Zadzwoń: (561) 429-4041",
  },
};

export default function NotFoundView({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <BlogShell locale={locale}>
      <section className="section-pad">
        <div className="container-site max-w-2xl">
          <p className="headline text-4xl font-bold leading-[0.92] tracking-tight text-white sm:text-5xl">
            Los Paisas Tires Shop
          </p>
          <span className="accent-rule accent-rule-lg" aria-hidden />
          <h1 className="mt-6 text-2xl font-semibold text-white">{c.heading}</h1>
          <p className="mt-4 text-white/70">{c.text}</p>
          <p className="mt-8 text-sm font-bold uppercase tracking-wide text-brand-gold">{c.linksLabel}</p>
          <ul className="mt-2">
            {c.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center text-white underline-offset-4 hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <a
              href={`tel:${BUSINESS.phoneE164}`}
              className="inline-flex min-h-[44px] items-center justify-center bg-brand-gold px-6 text-sm font-bold uppercase tracking-wide text-black hover:brightness-110"
            >
              {c.call}
            </a>
          </p>
        </div>
      </section>
    </BlogShell>
  );
}
