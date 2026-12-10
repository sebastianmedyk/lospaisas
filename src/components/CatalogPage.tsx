import BlogShell from "@/components/BlogShell";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import CatalogGrid from "@/components/CatalogGrid";
import SectionHeading from "@/components/SectionHeading";
import { rich } from "@/components/RichText";
import { BUSINESS } from "@/lib/constants";
import { getDictionary, type Locale } from "@/lib/i18n";
import { NEW_TIRE_MIN_PRICE } from "@/lib/new-tire-catalog";
import { catalogPath, homePath, IN_LANGUAGE } from "@/lib/routes";
import { breadcrumbJsonLd, newTireOffersJsonLd, pageServiceJsonLd } from "@/lib/seo";
import { absoluteUrl, SITE_URL } from "@/lib/site";

const WHATSAPP_URL = "https://wa.me/15614294041";

const COPY: Record<
  Locale,
  {
    crumb: string;
    h1: string;
    promo: string;
    cheapest: string;
    disclaimer: string;
    whatsapp: string;
    intro: string[];
    sections: { heading: string; paragraphs: string[] }[];
    serviceName: string;
    serviceDescription: string;
    grid: { filterLabel: string; all: string; perTire: string; altTemplate: string; countTemplate: string };
  }
> = {
  en: {
    crumb: "Catalog",
    h1: "New Tire Catalog",
    promo: `Cosmo new tires from $${NEW_TIRE_MIN_PRICE}, R15–R18. Catalog price includes alignment and balancing.`,
    cheapest: "Looking for the cheapest option? [Used tires start at $65](/en/services/used-tires), mounting and balancing included. Compare everything on [cheapest tires near me in West Palm Beach](/en/cheap-tires-west-palm-beach).",
    disclaimer: `Prices subject to change without notice. Call or WhatsApp ${BUSINESS.phoneDisplay} to confirm your size before you come.`,
    whatsapp: "WhatsApp for availability",
    intro: [
      "This Cosmo catalog lists 26 new tire sizes from R15 to R18, priced from $120 to $190 per tire. Filter by rim size, then call or send your size on WhatsApp to (561) 429-4041 so we can confirm it before you come.",
      "We are open every day from 8:00 AM to 7:00 PM, Sunday included, and no appointment is needed.",
    ],
    sections: [
      {
        heading: "Tire sizes from R15 to R18",
        paragraphs: [
          "The R in a tire size stands for radial, and the number after it is the rim diameter in inches: R15 fits a 15-inch wheel and R18 fits an 18-inch wheel. The catalog starts at $120 per tire with 195/65 R15, 205/65 R15 and 205/55 R16, and goes up to $190 for 265/70 R17 LT.",
          "Choose the size that is on your car today. If you are thinking about changing size, ask us first, because a different size changes the fit and the speedometer reading.",
        ],
      },
      {
        heading: "LT tires for pickups and SUVs",
        paragraphs: [
          "LT stands for light truck. These tires are built for heavier loads, which is why work trucks, pickups and larger SUVs often use them. The catalog includes LT sizes next to the passenger sizes: look for LT in the size, for example 265/70 R17 LT.",
          "If your truck came with LT tires, replace them with LT tires. Not sure what you have? Send us the size and we tell you.",
        ],
      },
      {
        heading: "How to read your tire size",
        paragraphs: [
          "The size is printed on the sidewall as a code like 205/55 R16. The first number, 205, is the width in millimeters. The second, 55, is the height of the sidewall as a percentage of the width. R means radial, and 16 is the rim diameter in inches.",
          "The sticker inside the driver door jamb shows the size the carmaker specified for your car. Send us that code on WhatsApp or bring the car, and we read it for you at the shop. Prices are subject to change without notice, so call to confirm your size and price before you come.",
        ],
      },
    ],
    serviceName: "New tires (Cosmo catalog)",
    serviceDescription: `New Cosmo tires R15–R18 from $${NEW_TIRE_MIN_PRICE} at Los Paisas Tires Shop in West Palm Beach. Catalog price includes alignment and balancing.`,
    grid: {
      filterLabel: "Filter by rim size",
      all: "All",
      perTire: "per tire",
      altTemplate: "Cosmo {size}: Cosmo catalog illustration, the same image is shared by several sizes",
      countTemplate: "{n} sizes",
    },
  },
  es: {
    crumb: "Catálogo",
    h1: "Catálogo de llantas nuevas",
    promo: `Llantas nuevas Cosmo desde $${NEW_TIRE_MIN_PRICE}, R15–R18. El precio del catálogo incluye alineación y balanceo.`,
    cheapest: "¿Buscas la opción más barata? [Las llantas usadas empiezan en $65](/servicios/llantas-usadas), con montaje y balanceo incluidos. Compara todo en [las llantas más baratas cerca de mí](/llantas-baratas-west-palm-beach).",
    disclaimer: `Precios sujetos a cambio sin previo aviso. Llama o escribe por WhatsApp al ${BUSINESS.phoneDisplay} para confirmar que tu medida está disponible antes de venir.`,
    whatsapp: "WhatsApp para disponibilidad",
    intro: [
      "Este catálogo Cosmo reúne 26 medidas de llantas nuevas de R15 a R18, con precios desde $120 hasta $190 por llanta. Filtra por tamaño de rin, y luego llama o mándanos tu medida por WhatsApp al (561) 429-4041 para confirmarla antes de venir.",
      "Abrimos todos los días de 8:00 AM a 7:00 PM, domingo incluido, y no necesitas cita.",
    ],
    sections: [
      {
        heading: "Medidas de llantas de R15 a R18",
        paragraphs: [
          "La R en la medida de una llanta quiere decir radial, y el número que sigue es el diámetro del rin en pulgadas: R15 va en un rin de 15 pulgadas y R18 en uno de 18. El catálogo empieza en $120 por llanta con las 195/65 R15, 205/65 R15 y 205/55 R16, y llega hasta $190 en la 265/70 R17 LT.",
          "Elige la medida que tiene hoy tu carro. Si piensas cambiar de medida, pregúntanos antes, porque una medida distinta cambia el ajuste y lo que marca el velocímetro.",
        ],
      },
      {
        heading: "Llantas LT para pickups y SUV",
        paragraphs: [
          "LT significa light truck, o camioneta de trabajo. Estas llantas están hechas para cargas más pesadas, por eso las usan muchas pickups, camionetas de trabajo y SUV grandes. El catálogo incluye medidas LT junto a las de pasajeros: busca LT en la medida, por ejemplo 265/70 R17 LT.",
          "Si tu camioneta salió con llantas LT, cámbialas por llantas LT. ¿No sabes cuáles tienes? Mándanos la medida y te decimos.",
        ],
      },
      {
        heading: "Cómo leer la medida de tu llanta",
        paragraphs: [
          "La medida viene impresa en el costado como un código tipo 205/55 R16. El primer número, 205, es el ancho en milímetros. El segundo, 55, es la altura del costado como porcentaje del ancho. R es radial, y 16 es el diámetro del rin en pulgadas.",
          "La etiqueta dentro de la puerta del conductor muestra la medida que el fabricante especificó para tu carro. Mándanos ese código por WhatsApp o trae el carro, y la leemos en el taller. Los precios pueden cambiar sin previo aviso, así que llama para confirmar tu medida y el precio antes de venir.",
        ],
      },
    ],
    serviceName: "Llantas nuevas (catálogo Cosmo)",
    serviceDescription: `Llantas nuevas Cosmo R15–R18 desde $${NEW_TIRE_MIN_PRICE} en Los Paisas Tires Shop, West Palm Beach. El precio del catálogo incluye alineación y balanceo.`,
    grid: {
      filterLabel: "Filtrar por rin",
      all: "Todas",
      perTire: "por llanta",
      altTemplate: "Cosmo {size}: ilustración del catálogo Cosmo, la misma imagen se usa para varias medidas",
      countTemplate: "{n} medidas",
    },
  },
  pl: {
    crumb: "Katalog",
    h1: "Katalog nowych opon",
    promo: `Nowe opony Cosmo od $${NEW_TIRE_MIN_PRICE}, R15–R18. Cena z katalogu obejmuje geometrię i wyważanie.`,
    cheapest: "Szukasz najtańszej opcji? [Używane opony od $65](/pl/uslugi/uzywane-opony), z montażem i wyważeniem w cenie. Porównaj wszystko na stronie [najtańsze opony w West Palm Beach](/pl/tanie-opony-west-palm-beach).",
    disclaimer: `Ceny mogą się zmienić bez uprzedzenia. Zadzwoń lub napisz na WhatsApp ${BUSINESS.phoneDisplay}, żeby potwierdzić dostępność rozmiaru przed przyjazdem.`,
    whatsapp: "WhatsApp — dostępność",
    intro: [
      "Ten katalog Cosmo zawiera 26 rozmiarów nowych opon od R15 do R18, w cenach od $120 do $190 za oponę. Przefiltruj według rozmiaru felgi, a potem zadzwoń albo wyślij rozmiar na WhatsApp pod (561) 429-4041, żebyśmy potwierdzili go, zanim przyjedziesz.",
      "Jesteśmy czynni codziennie od 8:00 AM do 7:00 PM, także w niedzielę, i nie trzeba się umawiać.",
    ],
    sections: [
      {
        heading: "Rozmiary opon od R15 do R18",
        paragraphs: [
          "Litera R w rozmiarze opony oznacza oponę radialną, a liczba po niej to średnica felgi w calach: R15 pasuje na felgę 15-calową, a R18 na 18-calową. Katalog zaczyna się od $120 za oponę przy rozmiarach 195/65 R15, 205/65 R15 i 205/55 R16, a kończy na $190 za 265/70 R17 LT.",
          "Wybierz rozmiar, który ma Twoje auto dzisiaj. Jeśli myślisz o zmianie rozmiaru, zapytaj nas najpierw, bo inny rozmiar zmienia dopasowanie i wskazania prędkościomierza.",
        ],
      },
      {
        heading: "Opony LT do pickupów i SUV-ów",
        paragraphs: [
          "LT to skrót od light truck, czyli lekka ciężarówka. Takie opony są zbudowane na większe obciążenia, dlatego często jeżdżą na nich pickupy, auta robocze i większe SUV-y. Katalog zawiera rozmiary LT obok osobowych: szukaj LT w oznaczeniu, na przykład 265/70 R17 LT.",
          "Jeśli Twój pickup miał fabrycznie opony LT, wymień je na opony LT. Nie wiesz, jakie masz? Wyślij nam rozmiar, a powiemy.",
        ],
      },
      {
        heading: "Jak odczytać rozmiar opony",
        paragraphs: [
          "Rozmiar jest wybity na boku opony jako kod w rodzaju 205/55 R16. Pierwsza liczba, 205, to szerokość w milimetrach. Druga, 55, to wysokość boku jako procent szerokości. R oznacza radialną, a 16 to średnica felgi w calach.",
          "Naklejka na słupku drzwi kierowcy pokazuje rozmiar, który producent przewidział dla Twojego auta. Wyślij nam ten kod na WhatsApp albo przyjedź autem, a odczytamy go w warsztacie. Ceny mogą się zmienić bez uprzedzenia, więc zadzwoń, żeby potwierdzić rozmiar i cenę, zanim przyjedziesz.",
        ],
      },
    ],
    serviceName: "Nowe opony (katalog Cosmo)",
    serviceDescription: `Nowe opony Cosmo R15–R18 od $${NEW_TIRE_MIN_PRICE} w Los Paisas Tires Shop, West Palm Beach. Cena z katalogu obejmuje geometrię i wyważanie.`,
    grid: {
      filterLabel: "Filtruj według felgi",
      all: "Wszystkie",
      perTire: "za oponę",
      altTemplate: "Cosmo {size}: ilustracja z katalogu Cosmo, to samo zdjęcie służy kilku rozmiarom",
      countTemplate: "Rozmiary: {n}",
    },
  },
};

export default function CatalogPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = COPY[locale];
  const path = catalogPath(locale);
  const pageUrl = absoluteUrl(path);

  return (
    <BlogShell locale={locale}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, url: absoluteUrl(homePath(locale)) },
          { name: c.crumb, url: pageUrl },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: c.h1,
          inLanguage: IN_LANGUAGE[locale],
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#business` },
        }}
      />
      <JsonLd
        data={pageServiceJsonLd({
          name: c.serviceName,
          description: c.serviceDescription,
          url: pageUrl,
          areaServed: ["West Palm Beach"],
          offers: newTireOffersJsonLd(pageUrl, locale),
        })}
      />
      <PageHero
        locale={locale}
        crumbs={[{ name: t.nav.home, href: homePath(locale) }, { name: c.crumb }]}
        breadcrumbLabel={t.a11y.breadcrumb}
        title={c.h1}
        titleId="catalog-heading"
        intro={
          <>
            <p>{c.promo}</p>
            <p className="text-base">{rich(c.cheapest)}</p>
          </>
        }
      />
      <section className="section-pad-after-hero" aria-labelledby="catalog-heading">
        <div className="container-site">
          <p className="max-w-3xl text-sm leading-relaxed text-white/70">{c.disclaimer}</p>
          <p className="mt-4 mb-8 flex flex-wrap gap-4 text-sm font-bold uppercase tracking-[0.14em]">
            <a href={BUSINESS.phoneTel} className="inline-flex min-h-[44px] items-center text-brand-gold hover:underline">
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-brand-gold hover:underline"
            >
              {c.whatsapp}
            </a>
          </p>
          <div className="mb-8 space-y-4">
            {c.intro.map((paragraph, i) => (
              <p key={i} className="max-w-3xl text-white/80 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <CatalogGrid labels={c.grid} />
        </div>
      </section>
      {c.sections.map((section, i) => (
        <section key={section.heading} className="section-pad border-t border-white/15" aria-labelledby={`catalog-extra-${i}`}>
          <div className="container-site max-w-3xl">
            <SectionHeading id={`catalog-extra-${i}`} title={section.heading} />
            <div className="mt-6 space-y-4 leading-relaxed text-white/80">
              {section.paragraphs.map((paragraph, j) => (
                <p key={j}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      ))}
    </BlogShell>
  );
}
