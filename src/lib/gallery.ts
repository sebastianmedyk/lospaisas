import { BUSINESS } from "@/lib/constants";
import type { Locale } from "@/lib/routes";

/**
 * Real photos of Los Paisas Tires Shop (shot by the shop team; no stock, no AI).
 * Files live in /public/photos: `<base>.webp` (full size) plus `<base>-800.webp` and `<base>-480.webp`.
 * Alt text describes only what is visible; captions add shop / location context. No prices beyond the
 * business-approved ones, no stock claims, no review markup.
 */
export type GalleryItem = {
  /** File name without extension, descriptive kebab-case (Google Images reads it). */
  base: string;
  width: number;
  height: number;
  title: Record<Locale, string>;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
};

const G = (
  base: string,
  width: number,
  height: number,
  title: [string, string, string],
  alt: [string, string, string],
  caption: [string, string, string],
): GalleryItem => ({
  base,
  width,
  height,
  title: { es: title[0], en: title[1], pl: title[2] },
  alt: { es: alt[0], en: alt[1], pl: alt[2] },
  caption: { es: caption[0], en: caption[1], pl: caption[2] },
});

export const GALLERY_ITEMS: GalleryItem[] = [
  G("tire-shop-storefront-military-trail-west-palm-beach-los-paisas-01", 1600, 1200,
    ["Fachada del taller en S Military Trl", "Shop storefront on S Military Trl", "Fasada warsztatu przy S Military Trl"],
    ["Fachada de Los Paisas Tires Shop con letrero rojo en poste, letrero Tires New & Used, Tire Shop, Open y dos carros al frente", "Los Paisas Tires Shop storefront with a red pole sign, Tires New & Used board, Tire Shop and Open signs, and two cars in front", "Fasada Los Paisas Tires Shop z czerwonym szyldem na słupie, tablicą Tires New & Used, napisami Tire Shop i Open oraz dwoma autami z przodu"],
    ["Nos encuentras en 1114 S Military Trl, West Palm Beach. Abierto todos los días, de 8 AM a 7 PM.", "Find us at 1114 S Military Trl, West Palm Beach. Open every day, 8 AM to 7 PM.", "Znajdziesz nas przy 1114 S Military Trl w West Palm Beach. Otwarte codziennie, od 8 do 19."]),
  G("tires-new-and-used-sign-pylon-west-palm-beach-los-paisas-02", 928, 1152,
    ["Letreros de Los Paisas y Tires New & Used", "Los Paisas and Tires New & Used signs", "Szyldy Los Paisas i Tires New & Used"],
    ["Letrero en poste con el logo de Los Paisas y letrero Tires New & Used sobre el pequeño edificio del taller, bajo un cielo azul", "Pole sign with the Los Paisas logo and a Tires New & Used sign above the small shop building under a blue sky", "Szyld na słupie z logo Los Paisas i tablica Tires New & Used nad małym budynkiem warsztatu pod błękitnym niebem"],
    ["Fíjate en el letrero rojo: llantas nuevas y usadas.", "Watch for the red pole sign: new and used tires.", "Szukaj czerwonego szyldu na słupie: opony nowe i używane."]),
  G("tire-shop-parking-lot-s-military-trail-west-palm-beach-los-paisas-03", 1600, 1200,
    ["Estacionamiento y entrada del taller", "Parking lot and shop entrance", "Parking i wejście do warsztatu"],
    ["Vista amplia del estacionamiento y la entrada del edificio Tire Shop bajo un cielo nublado", "Wide view of the parking lot and the entrance of the Tire Shop building under a cloudy sky", "Szeroki widok na parking i wejście do budynku Tire Shop pod zachmurzonym niebem"],
    ["El estacionamiento queda frente al taller, sobre S Military Trl.", "The parking lot is right in front of the shop, on S Military Trl.", "Parking znajduje się przed warsztatem, przy S Military Trl."]),
  G("tire-service-truck-west-palm-beach-los-paisas-04", 1197, 1600,
    ["Camión blanco del taller", "The shop's white truck", "Biała ciężarówka warsztatu"],
    ["Camión blanco de caja estacionado en el lote del taller, con la calcomanía del negocio en la puerta", "White box truck parked in the shop lot with the shop decal on the door", "Biała ciężarówka z zabudową zaparkowana na placu warsztatu, z naklejką firmy na drzwiach"],
    ["El camión de Los Paisas Tires Shop, estacionado en el taller.", "The Los Paisas Tires Shop truck, parked at the shop.", "Ciężarówka Los Paisas Tires Shop zaparkowana przy warsztacie."]),
  G("los-paisas-truck-door-decal-west-palm-beach-05", 1197, 1600,
    ["Calcomanía de Los Paisas en el camión", "Los Paisas decal on the truck", "Naklejka Los Paisas na ciężarówce"],
    ["Primer plano de la puerta de la cabina del camión con la calcomanía de Los Paisas y un número de teléfono", "Close-up of the truck cab door with the Los Paisas decal and a phone number", "Zbliżenie na drzwi kabiny ciężarówki z naklejką Los Paisas i numerem telefonu"],
    ["Para preguntas, llama al (561) 429-4041.", "Questions? Call (561) 429-4041.", "Pytania? Zadzwoń pod (561) 429-4041."]),
  G("team-member-new-tires-rack-west-palm-beach-los-paisas-06", 1600, 1200,
    ["Llantas nuevas en el taller", "New tires in the shop", "Nowe opony w warsztacie"],
    ["Integrante del equipo con camisa azul oscura junto a un estante de cuatro niveles con llantas nuevas de etiquetas naranjas", "Team member in a dark blue work shirt next to a four-level rack of new passenger tires with orange labels", "Członek zespołu w ciemnogranatowej koszulce roboczej obok czteropoziomowego regału z nowymi oponami z pomarańczowymi etykietami"],
    ["Llantas nuevas para carro, acomodadas en estantes dentro del taller.", "New passenger tires, organized on racks inside the shop.", "Nowe opony osobowe ułożone na regałach w warsztacie."]),
  G("new-tires-racks-wheel-balancer-west-palm-beach-los-paisas-07", 1600, 1200,
    ["Estantes de llantas nuevas y balanceadora", "New tire racks and wheel balancer", "Regały z nowymi oponami i wyważarka"],
    ["Dos estantes llenos de llantas nuevas dentro del taller y una balanceadora roja al fondo", "Two racks full of new tires inside the shop with a red wheel balancer in the back", "Dwa regały pełne nowych opon w warsztacie i czerwona wyważarka w głębi"],
    ["Llantas nuevas y la balanceadora, a pocos pasos una de otra.", "New tires and the wheel balancer, a few steps apart.", "Nowe opony i wyważarka, kilka kroków od siebie."]),
  G("new-passenger-tires-rack-west-palm-beach-los-paisas-08", 1600, 1200,
    ["Llantas nuevas para carro en el estante", "New passenger tires on the rack", "Nowe opony osobowe na regale"],
    ["Primer plano de llantas nuevas para carro en el estante, con etiquetas y medidas anotadas en los travesaños", "Close-up of new passenger tires on the rack with labels and sizes noted on the shelf beams", "Zbliżenie na nowe opony osobowe na regale, z etykietami i rozmiarami zapisanymi na belkach"],
    ["Cada estante lleva la medida anotada. Llantas nuevas Cosmo desde $120.", "Each shelf has its size written on it. New Cosmo tires from $120.", "Na każdej półce zapisany jest rozmiar. Nowe opony Cosmo od $120."]),
  G("new-tires-rack-sizes-display-west-palm-beach-los-paisas-09", 1600, 1200,
    ["Estante inclinado con llantas nuevas", "Angled rack of new tires", "Skośny regał z nowymi oponami"],
    ["Llantas nuevas en un estante inclinado que muestra la profundidad del almacenamiento del taller", "New tires on an angled rack showing how deep the shop's tire storage runs", "Nowe opony na skośnym regale pokazującym głębokość magazynu opon w warsztacie"],
    ["Llantas nuevas guardadas por medida dentro del taller.", "New tires stored by size inside the shop.", "Nowe opony przechowywane według rozmiaru w warsztacie."]),
  G("new-all-terrain-tires-rack-west-palm-beach-los-paisas-10", 1200, 1600,
    ["Llantas nuevas con banda para SUV y camioneta", "New SUV and truck style tires", "Nowe opony w stylu SUV i pickup"],
    ["Llantas nuevas con etiquetas naranjas en un estante metálico, con dibujo de banda tipo SUV o camioneta", "New tires with orange labels on a metal rack, with SUV or truck style tread", "Nowe opony z pomarańczowymi etykietami na metalowym regale, z bieżnikiem w stylu SUV lub pickupa"],
    ["Llantas para SUV y camioneta también pasan por nuestros estantes.", "SUV and truck tires are part of the racks too.", "Na naszych regałach są też opony do SUV-ów i pickupów."]),
  G("new-tires-rack-and-tire-changer-west-palm-beach-los-paisas-11", 928, 1152,
    ["Estante y desmontadora en el taller", "Tire rack and tire changer in the bay", "Regał i zmieniarka opon w warsztacie"],
    ["Estante de llantas en el taller bajo un letrero bilingüe que pide pagar en la oficina, con una desmontadora al frente", "Rack of tires in the bay under a bilingual sign asking customers to pay at the office, with a tire changer in front", "Regał z oponami w warsztacie pod dwujęzycznym znakiem z prośbą o płatność w biurze, ze zmieniarką opon na pierwszym planie"],
    ["El área de trabajo, con letreros en inglés y en español.", "The work area, with signs in English and Spanish.", "Strefa pracy z napisami po angielsku i hiszpańsku."]),
  G("tire-mounting-machine-closeup-west-palm-beach-los-paisas-12", 1200, 1600,
    ["Montaje de llanta en la desmontadora", "Mounting a tire on the changer", "Montaż opony na zmieniarce"],
    ["Mano con guante guiando una llanta en la máquina de montaje, en primer plano", "Close-up of a gloved hand guiding a tire on the mounting machine", "Zbliżenie na dłoń w rękawicy prowadzącą oponę na maszynie montażowej"],
    ["Montaje de llantas en el taller. En llantas usadas desde $65, montaje y balanceo van incluidos.", "Mounting a tire in the shop. On used tires from $65, mounting and balancing are included.", "Montaż opony w warsztacie. Przy oponach używanych od $65 montaż i wyważanie są w cenie."]),
  G("tire-installation-service-bay-west-palm-beach-los-paisas-13", 1193, 1600,
    ["Técnico con una rueda en el taller", "Technician at a wheel in the bay", "Mechanik przy kole w warsztacie"],
    ["Técnico con sombrero ancho agachado junto a la rueda de un carro en el taller, con llantas apiladas a su lado", "Technician in a wide hat crouched at a car wheel in the service bay with tires stacked nearby", "Mechanik w szerokim kapeluszu kuca przy kole samochodu w warsztacie, obok leżą stosy opon"],
    ["Instalación de llantas dentro del taller.", "Tire installation inside the shop.", "Montaż opon wewnątrz warsztatu."]),
  G("lug-nut-removal-tire-change-west-palm-beach-los-paisas-14", 900, 1600,
    ["Aflojando las tuercas de la rueda", "Loosening the lug nuts", "Odkręcanie nakrętek koła"],
    ["Técnico quitando las tuercas de la rueda de un carro para cambiar la llanta", "Technician removing the lug nuts from a car wheel to change the tire", "Mechanik odkręca nakrętki koła samochodu, aby wymienić oponę"],
    ["Primer paso del cambio de llantas: quitar la rueda del carro.", "First step of a tire change: taking the wheel off the car.", "Pierwszy krok wymiany opon: zdjęcie koła z auta."]),
  G("tire-patch-repair-inside-tire-west-palm-beach-los-paisas-15", 900, 1600,
    ["Reparación desde el interior de la llanta", "Patch repair from inside the tire", "Naprawa łatką od wewnątrz opony"],
    ["Técnico trabajando en un parche en el interior de una llanta", "Technician working on a patch repair on the inside of a tire", "Mechanik wykonuje naprawę łatką wewnątrz opony"],
    ["Reparación de llantas pinchadas: se trabaja desde el interior.", "Repairing punctured tires: the work is done from the inside.", "Naprawa przebitych opon: praca odbywa się od wewnątrz."]),
  G("tire-leak-test-tank-west-palm-beach-los-paisas-16", 1193, 1600,
    ["Tanque para buscar fugas en llantas", "Tank for finding tire leaks", "Zbiornik do wykrywania nieszczelności opon"],
    ["Pilas de llantas y un tanque de agua para probar fugas en el taller", "Stacks of tires and a water tank used for leak testing in the workshop", "Stosy opon i zbiornik z wodą do sprawdzania nieszczelności w warsztacie"],
    ["El tanque de agua ayuda a encontrar de dónde se escapa el aire.", "The water tank helps find where the air is escaping.", "Zbiornik z wodą pomaga znaleźć miejsce ucieczki powietrza."]),
  G("wheel-alignment-rack-bay-west-palm-beach-los-paisas-17", 1600, 1200,
    ["Carro elevado en el rack de alineación", "Car on the alignment rack", "Auto na stanowisku do geometrii"],
    ["Carro elevado en el rack de alineación con rampas amarillas en el taller, y llantas apiladas a un lado", "Car raised on the alignment rack with yellow ramps in the bay and tires stacked to one side", "Auto uniesione na stanowisku do geometrii z żółtymi najazdami w warsztacie i stosem opon z boku"],
    ["Área de alineación en el taller.", "The alignment area in the shop.", "Stanowisko do ustawiania geometrii w warsztacie."]),
  G("used-tires-stacked-inside-shop-west-palm-beach-los-paisas-18", 1600, 1200,
    ["Llantas usadas apiladas en el taller", "Used tires stacked in the shop", "Używane opony ułożone w warsztacie"],
    ["Llantas usadas apiladas dentro del taller frente a un estante", "Used tires stacked inside the shop in front of a rack", "Używane opony ułożone w stosy w warsztacie przed regałem"],
    ["Llantas usadas desde $65, con montaje y balanceo incluidos.", "Used tires from $65 with mounting and balancing included.", "Opony używane od $65 z montażem i wyważaniem w cenie."]),
  G("used-tires-sizes-marked-west-palm-beach-los-paisas-19", 1200, 1600,
    ["Medidas anotadas a mano en las llantas usadas", "Sizes handwritten on used tires", "Rozmiary zapisane ręcznie na oponach używanych"],
    ["Pilas de llantas usadas con las medidas escritas a mano en el costado", "Stacks of used tires with sizes handwritten on the sidewalls", "Stosy opon używanych z rozmiarami zapisanymi ręcznie na bokach"],
    ["Las medidas van anotadas a mano en las llantas.", "Sizes are written by hand on the tires.", "Rozmiary są zapisane ręcznie na oponach."]),
  G("used-tires-storage-room-west-palm-beach-los-paisas-20", 1600, 1200,
    ["Cuarto de almacenamiento de llantas usadas", "Used tire storage room", "Pomieszczenie z oponami używanymi"],
    ["Llantas usadas apiladas en un cuarto de almacenamiento", "Used tires stacked in a storage room", "Opony używane ułożone w stosy w pomieszczeniu magazynowym"],
    ["Parte del espacio donde guardamos llantas usadas.", "Part of the space where we keep used tires.", "Część miejsca, w którym przechowujemy opony używane."]),
  G("used-all-terrain-tires-yard-west-palm-beach-los-paisas-21", 1600, 1200,
    ["Llantas usadas todo terreno en el patio", "Used all-terrain tires in the yard", "Używane opony terenowe na placu"],
    ["Llantas usadas todo terreno apiladas sobre tarimas al aire libre, en el patio del taller", "Used all-terrain tires stacked on pallets outdoors in the shop yard", "Używane opony terenowe ułożone na paletach na świeżym powietrzu, na placu warsztatu"],
    ["Llantas usadas todo terreno, apiladas en el patio.", "Used all-terrain tires stacked in the yard.", "Używane opony terenowe ułożone na placu."]),
  G("wheel-balancing-west-palm-beach-los-paisas-08", 1440, 2560,
    ["Rueda en la máquina de balanceo", "Wheel on the balancing machine", "Koło na wyważarce"],
    ["Rueda montada en la máquina de balanceo con su pantalla digital", "Wheel mounted on the balancing machine with its digital display", "Koło zamocowane na wyważarce z cyfrowym wyświetlaczem"],
    ["Balanceo de ruedas. En las llantas que vendemos, el montaje y el balanceo van incluidos.", "Wheel balancing. On tires we sell, mounting and balancing are included.", "Wyważanie kół. Przy oponach, które sprzedajemy, montaż i wyważanie są w cenie."]),
];

export const galleryFile = (item: GalleryItem, size?: 480 | 800) =>
  `/photos/${item.base}${size ? `-${size}` : ""}.webp`;

/** Dedicated 1200x630 social image for the gallery pages (crop of the storefront photo). */
export const GALLERY_OG = {
  url: "/photos/los-paisas-tires-shop-galeria-og-west-palm-beach.jpg",
  width: 1200,
  height: 630,
} as const;

export const GALLERY_COPY: Record<
  Locale,
  {
    crumb: string;
    h1: string;
    intro: string;
    intro2: string;
    gridLabel: string;
    openFull: string;
    moreHeading: string;
    more: string;
    name: string;
    description: string;
  }
> = {
  es: {
    crumb: "Galería",
    h1: "Galería de fotos del taller",
    intro: `Fotos reales de Los Paisas Tires Shop, en ${BUSINESS.address}: la fachada, el taller, el equipo y los trabajos del día a día.`,
    intro2: "Llantas usadas desde $65 con montaje y balanceo incluidos. Llantas nuevas Cosmo desde $120.",
    gridLabel: "Fotos de Los Paisas Tires Shop",
    openFull: "Abrir la foto en tamaño completo",
    moreHeading: "Qué hacemos en el taller",
    more: "¿Quieres ver cómo trabajamos? Mira [llantas usadas](/servicios/llantas-usadas), [llantas nuevas](/servicios/llantas-nuevas), [balanceo](/servicios/balanceo), [reparación de llantas](/servicios/reparacion-de-llantas) y [servicio móvil](/servicios/servicio-movil), o pasa por el taller: [cómo llegar](/ubicacion).",
    name: "Galería de fotos de Los Paisas Tires Shop",
    description: "Fotos reales de Los Paisas Tires Shop en West Palm Beach: fachada, taller, balanceo, reparación e instalación de llantas.",
  },
  en: {
    crumb: "Gallery",
    h1: "Shop Photo Gallery",
    intro: `Real photos of Los Paisas Tires Shop at ${BUSINESS.address}: the storefront, the shop, the team and everyday jobs.`,
    intro2: "Used tires from $65 with mounting and balancing included. New Cosmo tires from $120.",
    gridLabel: "Photos of Los Paisas Tires Shop",
    openFull: "Open the full-size photo",
    moreHeading: "What we do in the shop",
    more: "Want to see how we work? Check [used tires](/en/services/used-tires), [new tires](/en/services/new-tires), [tire balancing](/en/services/tire-balancing), [tire repair](/en/services/tire-repair) and [mobile tire service](/en/services/mobile-tire-service), or stop by: [directions](/en/location).",
    name: "Los Paisas Tires Shop photo gallery",
    description: "Real photos of Los Paisas Tires Shop in West Palm Beach: storefront, shop, wheel balancing, tire repair and installation.",
  },
  pl: {
    crumb: "Galeria",
    h1: "Galeria zdjęć warsztatu",
    intro: `Prawdziwe zdjęcia Los Paisas Tires Shop przy ${BUSINESS.address}: fasada, warsztat, zespół i codzienna praca.`,
    intro2: "Opony używane od $65 z montażem i wyważaniem w cenie. Nowe opony Cosmo od $120.",
    gridLabel: "Zdjęcia Los Paisas Tires Shop",
    openFull: "Otwórz zdjęcie w pełnym rozmiarze",
    moreHeading: "Co robimy w warsztacie",
    more: "Chcesz zobaczyć, jak pracujemy? Zajrzyj do [opon używanych](/pl/uslugi/uzywane-opony), [nowych opon](/pl/uslugi/nowe-opony), [wyważania kół](/pl/uslugi/wywazanie-kol), [naprawy opon](/pl/uslugi/naprawa-opon) i [serwisu mobilnego](/pl/uslugi/mobilny-serwis-opon) albo wpadnij do nas: [jak dojechać](/pl/lokalizacja).",
    name: "Galeria zdjęć Los Paisas Tires Shop",
    description: "Prawdziwe zdjęcia Los Paisas Tires Shop w West Palm Beach: fasada, warsztat, wyważanie kół, naprawa i montaż opon.",
  },
};

