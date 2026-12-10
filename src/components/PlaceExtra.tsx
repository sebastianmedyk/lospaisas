import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { rich } from "@/components/RichText";
import type { Locale } from "@/lib/i18n";

type Extra = {
  heading: string;
  paragraphs: string[];
  sections?: { heading: string; paragraphs: string[] }[];
  linksHeading: string;
  links: { href: string; label: string }[];
};

/**
 * Answer-first block for the location and contact pages, in ES, EN and PL (AI-visibility plan,
 * 2026-11; extended with H3 sections in the 2026-12 SEO audit, LPS-14): "tire shop near me / open
 * Sunday" copy plus internal links into the services and hubs.
 * Facts only from the owner-confirmed list (see lib/cheap-hub.ts).
 */
const EXTRA: Partial<Record<"location" | "contact", Partial<Record<Locale, Extra>>>> = {
  location: {
    en: {
      heading: "Tire shop on Military Trail, open Sunday",
      paragraphs: [
        "Looking for a tire shop near Military Trail in West Palm Beach? Los Paisas Tires Shop is at 1114 S Military Trl, West Palm Beach, FL 33415, and it is open Monday through Sunday, 8:00 AM to 7:00 PM. Sunday is a normal workday here. Walk in with no appointment, or call (561) 429-4041 with your tire size.",
        "Used tires start from $65 and new Cosmo tires from $120, with mounting and balancing included when you buy the tire from us and no hidden fees. Alignment is free when you buy 4 new tires. We are a tire shop only: no oil changes or brakes. Drivers also come from Greenacres, Palm Springs and Lake Worth Beach, and the [mobile tire service](/en/services/mobile-tire-service) covers Palm Beach County.",
      ],
      sections: [
        {
          heading: "How to get here",
          paragraphs: [
            "The shop is at 1114 S Military Trl, West Palm Beach, FL 33415. S Military Trl is Military Trail, one of the main north-south roads in Palm Beach County. Use the directions button on this page to open the route in Google Maps or Apple Maps from wherever you are.",
            "Not sure you have the right place? Call (561) 429-4041 and we will talk you in.",
          ],
        },
        {
          heading: "Opening hours",
          paragraphs: [
            "We are open Monday to Sunday, 8:00 AM to 7:00 PM. Sunday is a normal working day here, so you can come for used or new tires, repairs, balancing or alignment. Walk-ins are welcome and no appointment is needed. If you are coming close to closing time, call first.",
          ],
        },
        {
          heading: "Drivers coming from nearby towns",
          paragraphs: [
            "Greenacres, Lake Worth Beach and Palm Springs are all in Palm Beach County, south of West Palm Beach, and the drive up S Military Trl leads to the shop. We have a short page for each of those towns, and each one explains how the mobile tire service works there.",
            "If the car cannot be driven, call (561) 429-4041 and ask about the mobile service. We confirm the address before the van leaves.",
          ],
        },
        {
          heading: "What to bring",
          paragraphs: [
            "Bring the car. If you know your tire size, bring it or send it on WhatsApp; if you do not, we read it for you at the shop. If you already bought tires somewhere else, bring them and we mount them. A used tire is checked for tread, sidewalls and size before it is sold, and we show you the tire before we mount it.",
          ],
        },
      ],
      linksHeading: "What we do at this address",
      links: [
        { href: "/en/services/used-tires", label: "Used tires from $65" },
        { href: "/en/services/new-tires", label: "New Cosmo tires from $120" },
        { href: "/en/cheap-tires-west-palm-beach", label: "Cheapest tires near me: compare your options" },
        { href: "/en/catalog", label: "New tire catalog with prices" },
        { href: "/en/services/tire-repair", label: "Tire repair and vulcanization" },
        { href: "/en/services/wheel-alignment", label: "Wheel alignment, free with 4 new tires" },
        { href: "/en/services/tire-balancing", label: "Tire balancing, no hidden fees" },
        { href: "/en/services/tire-installation", label: "Install tires you bought elsewhere" },
        { href: "/en/blog/flat-tire-sunday-military-trail", label: "Flat tire on Sunday on Military Trl" },
        { href: "/en/services", label: "All tire services" },
      ],
    },
    es: {
      heading: "Llantera en Military Trail, abierta los 7 días",
      paragraphs: [
        "¿Buscas una llantera cerca de Military Trail en West Palm Beach? Los Paisas Tires Shop está en 1114 S Military Trl, West Palm Beach, FL 33415, y abre de lunes a domingo, de 8:00 AM a 7:00 PM. El domingo aquí es un día normal de trabajo. Llega sin cita o llama al (561) 429-4041 con tu medida.",
        "Las llantas usadas empiezan desde $65 y las Cosmo nuevas desde $120, con montaje y balanceo incluidos cuando nos compras la llanta y sin cargos ocultos. Somos un taller solo de llantas. También llegan clientes de Greenacres, Palm Springs y Lake Worth Beach, y el [servicio móvil de llantas](/servicios/servicio-movil) atiende Palm Beach County.",
      ],
      sections: [
        {
          heading: "Cómo llegar",
          paragraphs: [
            "El taller está en 1114 S Military Trl, West Palm Beach, FL 33415. S Military Trl es Military Trail, una de las avenidas principales de norte a sur en Palm Beach County. Usa el botón de cómo llegar en esta página para abrir la ruta en Google Maps o Apple Maps desde donde estés.",
            "¿No estás seguro de haber llegado al lugar correcto? Llama al (561) 429-4041 y te guiamos.",
          ],
        },
        {
          heading: "Horario",
          paragraphs: [
            "Abrimos de lunes a domingo, de 8:00 AM a 7:00 PM. El domingo es un día normal de trabajo, así que puedes venir por llantas usadas o nuevas, reparación, balanceo o alineación. Puedes llegar sin cita. Si vienes cerca de la hora de cierre, llama antes.",
          ],
        },
        {
          heading: "Si vienes de pueblos cercanos",
          paragraphs: [
            "Greenacres, Lake Worth Beach y Palm Springs están en Palm Beach County, al sur de West Palm Beach, y el camino por S Military Trl lleva hasta el taller. Tenemos una página corta para cada pueblo, y cada una explica cómo funciona allí el servicio móvil de llantas.",
            "Si el carro no se puede manejar, llama al (561) 429-4041 y pregunta por el servicio móvil. Confirmamos la dirección antes de que salga la van.",
          ],
        },
        {
          heading: "Qué traer",
          paragraphs: [
            "Trae el carro. Si sabes la medida de tus llantas, tráela o mándala por WhatsApp; si no, la leemos en el taller. Si ya compraste llantas en otro lado, tráelas y las montamos. Cada llanta usada se revisa (piso, costados y medida) antes de venderse, y te la enseñamos antes de montarla.",
          ],
        },
      ],
      linksHeading: "Qué hacemos en esta dirección",
      links: [
        { href: "/servicios/llantas-usadas", label: "Llantas usadas desde $65" },
        { href: "/servicios/llantas-nuevas", label: "Llantas nuevas Cosmo desde $120" },
        { href: "/llantas-baratas-west-palm-beach", label: "Las llantas más baratas cerca de mí" },
        { href: "/catalogo", label: "Catálogo de llantas nuevas con precios" },
        { href: "/servicios/reparacion-de-llantas", label: "Reparación y vulcanizado de llantas" },
        { href: "/servicios/alineacion", label: "Alineación de carro" },
        { href: "/servicios/balanceo", label: "Balanceo de llantas, sin cargos ocultos" },
        { href: "/servicios/instalacion-de-llantas", label: "Instalamos las llantas que compraste en otro lado" },
        { href: "/servicios", label: "Todos los servicios de llantas" },
      ],
    },
    pl: {
      heading: "Warsztat opon przy Military Trail, czynny 7 dni",
      paragraphs: [
        "Szukasz warsztatu opon przy Military Trail w West Palm Beach? Los Paisas Tires Shop mieści się pod adresem 1114 S Military Trl, West Palm Beach, FL 33415, i jest czynny od poniedziałku do niedzieli, od 8:00 AM do 7:00 PM. Niedziela to u nas zwykły dzień pracy. Wejdź bez umawiania albo zadzwoń pod (561) 429-4041 z rozmiarem opony.",
        "Używane opony kosztują od $65, a nowe Cosmo od $120, z montażem i wyważaniem w cenie, gdy kupujesz oponę u nas, bez ukrytych opłat. Jesteśmy warsztatem tylko od opon. Przyjeżdżają do nas kierowcy z Greenacres, Palm Springs i Lake Worth Beach, a [mobilny serwis opon](/pl/uslugi/mobilny-serwis-opon) działa w Palm Beach County.",
      ],
      sections: [
        {
          heading: "Jak dojechać",
          paragraphs: [
            "Warsztat jest pod adresem 1114 S Military Trl, West Palm Beach, FL 33415. S Military Trl to Military Trail, jedna z głównych dróg biegnących z północy na południe w Palm Beach County. Użyj przycisku z dojazdem na tej stronie, żeby otworzyć trasę w Google Maps albo Apple Maps z miejsca, w którym jesteś.",
            "Nie masz pewności, czy jesteś w dobrym miejscu? Zadzwoń pod (561) 429-4041, a pokierujemy Cię.",
          ],
        },
        {
          heading: "Godziny otwarcia",
          paragraphs: [
            "Jesteśmy czynni od poniedziałku do niedzieli, od 8:00 AM do 7:00 PM. Niedziela to zwykły dzień pracy, więc możesz przyjechać po opony używane lub nowe, naprawę, wyważanie albo geometrię. Możesz wejść bez umawiania. Jeśli będziesz tuż przed zamknięciem, zadzwoń wcześniej.",
          ],
        },
        {
          heading: "Dla kierowców z okolicznych miejscowości",
          paragraphs: [
            "Greenacres, Lake Worth Beach i Palm Springs leżą w Palm Beach County, na południe od West Palm Beach, a droga S Military Trl prowadzi prosto do warsztatu. Dla każdej z tych miejscowości mamy krótką stronę, która opisuje, jak działa tam mobilny serwis opon.",
            "Jeśli autem nie da się jechać, zadzwoń pod (561) 429-4041 i zapytaj o serwis mobilny. Adres potwierdzamy, zanim wyjedzie van.",
          ],
        },
        {
          heading: "Co zabrać",
          paragraphs: [
            "Przyjedź autem. Jeśli znasz rozmiar opon, przywieź go albo wyślij na WhatsApp; jeśli nie, odczytamy go w warsztacie. Jeśli opony kupiłeś już gdzie indziej, przywieź je, a zamontujemy. Każdą używaną oponę sprawdzamy (bieżnik, boki, rozmiar) przed sprzedażą i pokazujemy ją przed montażem.",
          ],
        },
      ],
      linksHeading: "Co robimy pod tym adresem",
      links: [
        { href: "/pl/uslugi/uzywane-opony", label: "Używane opony od $65" },
        { href: "/pl/uslugi/nowe-opony", label: "Nowe opony Cosmo od $120" },
        { href: "/pl/tanie-opony-west-palm-beach", label: "Najtańsze opony w pobliżu" },
        { href: "/pl/katalog", label: "Katalog nowych opon z cenami" },
        { href: "/pl/uslugi/naprawa-opon", label: "Naprawa i wulkanizacja opon" },
        { href: "/pl/uslugi/ustawianie-geometrii", label: "Ustawianie geometrii" },
        { href: "/pl/uslugi/wywazanie-kol", label: "Wyważanie kół, bez ukrytych opłat" },
        { href: "/pl/uslugi/montaz-opon", label: "Montaż opon kupionych gdzie indziej" },
        { href: "/pl/uslugi", label: "Wszystkie usługi oponiarskie" },
      ],
    },
  },
  contact: {
    en: {
      heading: "Before you call: prices and answers",
      paragraphs: [
        "Most calls are about price, sizes and hours. Used tires start from $65 and new Cosmo tires from $120, mounting and balancing included when you buy the tire from us. We are open 7 days a week, 8:00 AM to 7:00 PM, Sunday too, and no appointment is needed. Have your tire size ready (it is printed on the sidewall) and we can confirm your size before you drive over.",
      ],
      sections: [
        {
          heading: "Three ways to reach us",
          paragraphs: [
            "Call (561) 429-4041 during shop hours, every day from 8:00 AM to 7:00 PM, Sunday included. If you would rather type, send a WhatsApp message or an SMS: both buttons are at the top of this page. Our team answers in English and Spanish.",
            "Prefer to see the route first? Use the directions button on this page to open Google Maps or Apple Maps. The shop is on S Military Trl in West Palm Beach, FL 33415.",
          ],
        },
        {
          heading: "What to send us before you drive over",
          paragraphs: [
            "Send the tire size printed on the sidewall, for example 205/55 R16, plus the year, make and model of the car. Tell us whether you are looking for used tires or new ones. A photo of the sidewall works too. With that we can tell you what we have for your car before you leave home.",
            "Not sure where the size is? Bring the car. We read it for you at the shop, and you do not need an appointment.",
          ],
        },
        {
          heading: "Walk-ins, prices and timing",
          paragraphs: [
            "Walk-ins are welcome every day at 1114 S Military Trl. Used tires start from $65, and mounting and balancing are included when you buy the tire from us. The exact price for your size is given before we mount anything, with no surprise fees at the register.",
            "Times depend on how busy the shop is. As a guide, a plug or puncture repair takes about 15 to 20 minutes and balancing about 15 to 20 minutes. If you are in a hurry, call before you come.",
          ],
        },
        {
          heading: "Payment and financing",
          paragraphs: [
            "We accept cash, credit cards, debit cards and NFC contactless payments. Financing is available through Snap: you fill out an online form and the credit decision usually comes in about 15 minutes. Ask at the shop or call us.",
          ],
        },
        {
          heading: "A tire-only shop",
          paragraphs: [
            "Los Paisas Tires Shop does tires and only tires: used and new tires, repair and vulcanization, balancing, wheel alignment, mounting tires you bought somewhere else, and a mobile tire service in Palm Beach County. For the mobile service, call first so we can confirm the address before the van leaves.",
          ],
        },
      ],
      linksHeading: "Quick links",
      links: [
        { href: "/en/cheap-tires-west-palm-beach", label: "Cheapest tires near me: used from $65" },
        { href: "/en/services/used-tires", label: "Used tires from $65" },
        { href: "/en/catalog", label: "New tire catalog with prices" },
        { href: "/en/blog/how-to-read-tire-size-on-sidewall", label: "How to read your tire size" },
        { href: "/en/services", label: "All tire services" },
      ],
    },
    es: {
      heading: "Antes de llamar: precios y respuestas",
      paragraphs: [
        "La mayoría de las llamadas son por precio, medida y horario. Las llantas usadas empiezan desde $65 y las Cosmo nuevas desde $120, con montaje y balanceo incluidos cuando nos compras la llanta. Abrimos los 7 días, de 8:00 AM a 7:00 PM, domingo también, y no hace falta cita. Ten a la mano la medida de tu llanta (viene impresa en el costado) y la confirmamos antes de que manejes hasta aquí.",
      ],
      sections: [
        {
          heading: "Tres formas de contactarnos",
          paragraphs: [
            "Llama al (561) 429-4041 en horario del taller, todos los días de 8:00 AM a 7:00 PM, domingo incluido. Si prefieres escribir, mándanos un WhatsApp o un SMS: los dos botones están arriba en esta página. Te atendemos en español y en inglés.",
            "¿Quieres ver la ruta primero? Usa el botón de cómo llegar para abrir Google Maps o Apple Maps. El taller está en S Military Trl, en West Palm Beach, FL 33415.",
          ],
        },
        {
          heading: "Qué mandarnos antes de venir",
          paragraphs: [
            "Envía la medida que viene impresa en el costado de la llanta, por ejemplo 205/55 R16, junto con el año, la marca y el modelo del carro. Dinos si buscas llantas usadas o nuevas. Una foto del costado también sirve. Con eso te decimos qué tenemos para tu carro antes de que salgas de casa.",
            "¿No sabes dónde está la medida? Trae el carro. La leemos en el taller y no necesitas cita.",
          ],
        },
        {
          heading: "Sin cita, precios y tiempos",
          paragraphs: [
            "Puedes llegar sin cita todos los días a 1114 S Military Trl. Las llantas usadas empiezan desde $65, y el montaje y el balanceo van incluidos cuando nos compras la llanta. El precio exacto de tu medida se dice antes de montar, sin cargos sorpresa en caja.",
            "Los tiempos dependen de cuánta gente haya en el taller. De referencia: un plug o una reparación de ponchadura toma unos 15 a 20 minutos, y el balanceo otros 15 a 20 minutos. Si tienes prisa, llama antes de venir.",
          ],
        },
        {
          heading: "Formas de pago y financiamiento",
          paragraphs: [
            "Aceptamos efectivo, tarjeta de crédito, tarjeta de débito y pago NFC (contactless). Hay financiamiento a través de Snap: llenas un formulario en línea y la decisión de crédito suele llegar en unos 15 minutos. Pregunta en el taller o llámanos.",
          ],
        },
        {
          heading: "Un taller solo de llantas",
          paragraphs: [
            "Los Paisas Tires Shop hace llantas y solo llantas: llantas usadas y nuevas, reparación y vulcanizado, balanceo, alineación, montaje de llantas que compraste en otro lado y servicio móvil en Palm Beach County. Para el servicio móvil, llama primero para confirmar la dirección antes de que salga la van.",
          ],
        },
      ],
      linksHeading: "Enlaces rápidos",
      links: [
        { href: "/llantas-baratas-west-palm-beach", label: "Las llantas más baratas cerca de mí: usadas desde $65" },
        { href: "/servicios/llantas-usadas", label: "Llantas usadas desde $65" },
        { href: "/catalogo", label: "Catálogo de llantas nuevas con precios" },
        { href: "/blog/como-leer-medida-llanta-costado", label: "Cómo leer la medida de tu llanta" },
        { href: "/servicios", label: "Todos los servicios de llantas" },
      ],
    },
    pl: {
      heading: "Zanim zadzwonisz: ceny i odpowiedzi",
      paragraphs: [
        "Większość telefonów dotyczy ceny, rozmiaru i godzin. Opony używane zaczynają się od $65, a nowe Cosmo od $120, z montażem i wyważaniem w cenie, gdy kupujesz oponę u nas. Jesteśmy czynni 7 dni w tygodniu, od 8:00 AM do 7:00 PM, także w niedzielę, i nie trzeba się umawiać. Miej pod ręką rozmiar opony (jest wybity na boku), a potwierdzimy go, zanim dojedziesz.",
      ],
      sections: [
        {
          heading: "Trzy sposoby, żeby się z nami skontaktować",
          paragraphs: [
            "Zadzwoń pod (561) 429-4041 w godzinach pracy warsztatu, codziennie od 8:00 AM do 7:00 PM, także w niedzielę. Jeśli wolisz pisać, wyślij wiadomość na WhatsApp albo SMS: oba przyciski są na górze tej strony. Obsługujemy po angielsku i po hiszpańsku.",
            "Chcesz najpierw zobaczyć trasę? Użyj przycisku z dojazdem, żeby otworzyć Google Maps albo Apple Maps. Warsztat jest przy S Military Trl w West Palm Beach, FL 33415.",
          ],
        },
        {
          heading: "Co wysłać, zanim przyjedziesz",
          paragraphs: [
            "Wyślij rozmiar wybity na boku opony, na przykład 205/55 R16, oraz rok, markę i model auta. Napisz, czy szukasz opon używanych, czy nowych. Zdjęcie boku opony też wystarczy. Dzięki temu powiemy, co mamy do Twojego auta, zanim wyjedziesz z domu.",
            "Nie wiesz, gdzie jest rozmiar? Przyjedź autem. Odczytamy go w warsztacie, a umawiać się nie trzeba.",
          ],
        },
        {
          heading: "Bez umawiania, ceny i czas",
          paragraphs: [
            "Możesz wejść bez umawiania codziennie, 1114 S Military Trl. Używane opony kosztują od $65, a montaż i wyważanie są w cenie, gdy kupujesz oponę u nas. Dokładną cenę za Twój rozmiar podajemy przed montażem, bez niespodzianek przy kasie.",
            "Czas zależy od tego, jak ruchliwy jest warsztat. Orientacyjnie: łatka albo naprawa przebicia trwa około 15–20 minut, wyważanie też około 15–20 minut. Jeśli się spieszysz, zadzwoń przed przyjazdem.",
          ],
        },
        {
          heading: "Płatności i finansowanie",
          paragraphs: [
            "Przyjmujemy gotówkę, karty kredytowe, karty debetowe i płatności zbliżeniowe NFC. Finansowanie jest przez Snap: wypełniasz formularz online, a decyzja kredytowa zwykle pada w około 15 minut. Zapytaj w warsztacie albo zadzwoń.",
          ],
        },
        {
          heading: "Warsztat tylko od opon",
          paragraphs: [
            "Los Paisas Tires Shop zajmuje się oponami i tylko oponami: opony używane i nowe, naprawa i wulkanizacja, wyważanie, ustawianie geometrii, montaż opon kupionych gdzie indziej oraz mobilny serwis opon w Palm Beach County. W sprawie serwisu mobilnego zadzwoń najpierw, żebyśmy potwierdzili adres, zanim wyjedzie van.",
          ],
        },
      ],
      linksHeading: "Szybkie linki",
      links: [
        { href: "/pl/tanie-opony-west-palm-beach", label: "Najtańsze opony w pobliżu: używane od $65" },
        { href: "/pl/uslugi/uzywane-opony", label: "Używane opony od $65" },
        { href: "/pl/katalog", label: "Katalog nowych opon z cenami" },
        { href: "/pl/blog/jak-odczytac-rozmiar-opony", label: "Jak odczytać rozmiar opony" },
        { href: "/pl/uslugi", label: "Wszystkie usługi oponiarskie" },
      ],
    },
  },
};

export default function PlaceExtra({ kind, locale }: { kind: "location" | "contact"; locale: Locale }) {
  const extra = EXTRA[kind]?.[locale];
  if (!extra) return null;
  const id = `place-extra-${kind}`;
  return (
    <section className="section-pad border-t border-white/15" aria-labelledby={id}>
      <div className="container-site max-w-3xl">
        <SectionHeading id={id} title={extra.heading} />
        <div className="mt-6 space-y-4 leading-relaxed text-white/80">
          {extra.paragraphs.map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
        </div>
        {extra.sections?.map((section) => (
          <div key={section.heading}>
            <h3 className="headline mt-8 text-2xl font-bold text-white">{section.heading}</h3>
            <div className="mt-4 space-y-4 leading-relaxed text-white/80">
              {section.paragraphs.map((p, i) => (
                <p key={i}>{rich(p)}</p>
              ))}
            </div>
          </div>
        ))}
        <h3 className="headline mt-8 text-2xl font-bold text-white">{extra.linksHeading}</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {extra.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="card-dark block text-white hover:text-brand-gold">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
