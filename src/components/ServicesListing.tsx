import BlogShell from "@/components/BlogShell";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import ServiceCards from "@/components/ServiceCards";
import SectionHeading from "@/components/SectionHeading";
import { getDictionary, type Locale } from "@/lib/i18n";
import { breadcrumbJsonLd } from "@/lib/seo";
import { homePath, servicesPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

/** Answer-first copy below the service cards (LPS-14 SEO audit). Facts only from the owner-confirmed list. */
const COPY: Record<
  Locale,
  { heading: string; intro: string; sections: { heading: string; paragraphs: string[] }[] }
> = {
  en: {
    heading: "Tire services at 1114 S Military Trl, West Palm Beach",
    intro: "Los Paisas Tires Shop is a tire-only shop on S Military Trl in West Palm Beach, open 7 days a week from 8:00 AM to 7:00 PM, Sunday included. Walk in without an appointment or call (561) 429-4041. Everything listed above is done at the shop, and our team speaks English and Spanish.",
    sections: [
      {
        heading: "Tires: used, new and your own",
        paragraphs: [
          "Used tires start from $65 with mounting and balancing included, and each one is checked for tread, sidewalls and size before it is sold. New Cosmo tires start from $120, and the full list of sizes is in the catalog. If you already bought tires somewhere else, bring them in and we mount them.",
        ],
      },
      {
        heading: "Repair, balancing and alignment",
        paragraphs: [
          "A nail or a slow leak? We repair and vulcanize the tire when it can be repaired safely, and a plug or puncture repair takes about 15 to 20 minutes depending on how busy the shop is. If the steering wheel shakes on the highway, balancing is the usual fix, and it also takes about 15 to 20 minutes. If the car pulls to one side or the tires wear on one edge, that is an alignment job, which takes about an hour on its own.",
          "A bulge or a cut on the sidewall cannot be patched. That tire has to be replaced.",
        ],
      },
      {
        heading: "Mobile tire service",
        paragraphs: [
          "When the car should stay where it is, the mobile tire service comes to you in Greenacres, Lake Worth Beach, Palm Springs and West Palm Beach. Call (561) 429-4041 first so we can confirm the address and the stop before the van leaves.",
        ],
      },
      {
        heading: "Not sure where to start?",
        paragraphs: [
          "Call or send a WhatsApp message with your tire size and a short description of the problem, and we tell you whether you need a repair, a used tire or a new one. If a used tire is a poor match for the car, we say so and show you a new one.",
        ],
      },
    ],
  },
  es: {
    heading: "Servicios de llantas en 1114 S Military Trl, West Palm Beach",
    intro: "Los Paisas Tires Shop es un taller solo de llantas en S Military Trl, en West Palm Beach, abierto los 7 días de 8:00 AM a 7:00 PM, domingo incluido. Llega sin cita o llama al (561) 429-4041. Todo lo que ves arriba se hace en el taller, y nuestro equipo habla español e inglés.",
    sections: [
      {
        heading: "Llantas: usadas, nuevas y las tuyas",
        paragraphs: [
          "Las llantas usadas empiezan desde $65 con montaje y balanceo incluidos, y cada una se revisa (piso, costados y medida) antes de venderse. Las Cosmo nuevas empiezan desde $120, y la lista completa de medidas está en el catálogo. Si ya compraste llantas en otro lado, tráelas y las montamos.",
        ],
      },
      {
        heading: "Reparación, balanceo y alineación",
        paragraphs: [
          "¿Un clavo o una fuga lenta? Reparamos y vulcanizamos la llanta cuando se puede reparar con seguridad, y un plug o una reparación de ponchadura toma unos 15 a 20 minutos, según cuánta gente haya en el taller. Si el volante vibra en la autopista, lo normal es balanceo, que también toma unos 15 a 20 minutos. Si el carro se va hacia un lado o las llantas se gastan por un borde, es trabajo de alineación, que sola toma cerca de una hora.",
          "Un bulto o un corte en el costado no se puede parchar. Esa llanta hay que cambiarla.",
        ],
      },
      {
        heading: "Servicio móvil de llantas",
        paragraphs: [
          "Cuando el carro debe quedarse donde está, el servicio móvil de llantas va hasta ti en Greenacres, Lake Worth Beach, Palm Springs y West Palm Beach. Llama primero al (561) 429-4041 para confirmar la dirección y la parada antes de que salga la van.",
        ],
      },
      {
        heading: "¿No sabes por dónde empezar?",
        paragraphs: [
          "Llama o mándanos un WhatsApp con la medida de tu llanta y una descripción corta del problema, y te decimos si necesitas una reparación, una llanta usada o una nueva. Si una usada no le queda bien al carro, te lo decimos y te enseñamos una nueva.",
        ],
      },
    ],
  },
  pl: {
    heading: "Usługi oponiarskie pod adresem 1114 S Military Trl, West Palm Beach",
    intro: "Los Paisas Tires Shop to warsztat tylko od opon przy S Military Trl w West Palm Beach, czynny 7 dni w tygodniu od 8:00 AM do 7:00 PM, także w niedzielę. Wejdź bez umawiania albo zadzwoń pod (561) 429-4041. Wszystko, co widzisz powyżej, robimy w warsztacie, a nasz zespół mówi po angielsku i po hiszpańsku.",
    sections: [
      {
        heading: "Opony: używane, nowe i Twoje",
        paragraphs: [
          "Używane opony kosztują od $65 z montażem i wyważaniem w cenie, a każdą sprawdzamy (bieżnik, boki, rozmiar) przed sprzedażą. Nowe Cosmo zaczynają się od $120, a pełna lista rozmiarów jest w katalogu. Jeśli opony kupiłeś już gdzie indziej, przywieź je, a zamontujemy.",
        ],
      },
      {
        heading: "Naprawa, wyważanie i geometria",
        paragraphs: [
          "Gwóźdź albo powolny ubytek powietrza? Naprawiamy i wulkanizujemy oponę, gdy da się ją bezpiecznie naprawić, a łatka lub naprawa przebicia trwa około 15–20 minut, zależnie od tego, jak ruchliwy jest warsztat. Jeśli kierownica drży na autostradzie, zwykle pomaga wyważanie, które też trwa około 15–20 minut. Jeśli auto ściąga na bok albo opony zużywają się na jednej krawędzi, to sprawa geometrii, która sama zajmuje około godziny.",
          "Wybrzuszenia ani rozcięcia na boku opony nie da się załatać. Taką oponę trzeba wymienić.",
        ],
      },
      {
        heading: "Mobilny serwis opon",
        paragraphs: [
          "Gdy auto powinno zostać tam, gdzie stoi, mobilny serwis opon przyjeżdża do Ciebie w Greenacres, Lake Worth Beach, Palm Springs i West Palm Beach. Zadzwoń najpierw pod (561) 429-4041, żebyśmy potwierdzili adres i miejsce postoju, zanim wyjedzie van.",
        ],
      },
      {
        heading: "Nie wiesz, od czego zacząć?",
        paragraphs: [
          "Zadzwoń albo napisz na WhatsApp z rozmiarem opony i krótkim opisem problemu, a powiemy, czy potrzebna jest naprawa, używana opona czy nowa. Jeśli używana opona słabo pasuje do auta, mówimy to i pokazujemy nową.",
        ],
      },
    ],
  },
};

type Props = {
  locale: Locale;
};

export default function ServicesListing({ locale }: Props) {
  const t = getDictionary(locale);
  const copyBlock = COPY[locale];
  const listingPath = servicesPath(locale);
  const listingUrl = absoluteUrl(listingPath);

  return (
    <BlogShell locale={locale}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, url: absoluteUrl(homePath(locale)) },
          { name: t.nav.services, url: listingUrl },
        ])}
      />
      <section className="px-4 pb-14 pt-6 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8 lg:pb-24" aria-labelledby="services-listing-heading">
        <div className="container-site">
          <nav
            className="mb-3 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/50"
            aria-label={t.a11y.breadcrumb}
          >
            <Link href={homePath(locale)} className="transition hover:text-brand-gold">
              {t.nav.home}
            </Link>
            <span aria-hidden>/</span>
            <span className="text-white/80">{t.nav.services}</span>
          </nav>
          <h1
            id="services-listing-heading"
            className="mb-6 headline text-3xl font-bold leading-none tracking-tight text-white sm:text-4xl"
          >
            {t.services.h1}
          </h1>
          <ServiceCards showDescriptions headingLevel="h2" />
        </div>
      </section>
      <section className="section-pad border-t border-white/15" aria-labelledby="services-listing-extra">
        <div className="container-site max-w-3xl">
          <SectionHeading id="services-listing-extra" title={copyBlock.heading} />
          <p className="mt-6 leading-relaxed text-white/80">{copyBlock.intro}</p>
          {copyBlock.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="headline mt-8 text-2xl font-bold text-white">{section.heading}</h3>
              <div className="mt-4 space-y-4 leading-relaxed text-white/80">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </BlogShell>
  );
}
