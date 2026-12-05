import { BUSINESS } from "@/lib/constants";
import type { Locale } from "@/lib/routes";
import type { Photo } from "@/lib/photos";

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
    ["Llantera Los Paisas en West Palm Beach", "Los Paisas tire shop in West Palm Beach", "Serwis opon Los Paisas w West Palm Beach"],
    ["Llantera en West Palm Beach con letreros Tire Shop, Open y Tires New & Used, y dos carros al frente", "Tire shop West Palm Beach storefront with Tire Shop, Open and Tires New & Used signs, and two cars out front", "Fasada serwisu opon w West Palm Beach z szyldami Tire Shop, Open i Tires New & Used oraz dwoma autami z przodu"],
    ["Los Paisas Tires Shop en 1114 S Military Trl, West Palm Beach. Abierto todos los días, también el domingo, de 8 AM a 7 PM.", "Los Paisas Tires Shop at 1114 S Military Trl, West Palm Beach. Open every day, including Sunday, 8 AM to 7 PM.", "Los Paisas Tires Shop przy 1114 S Military Trl w West Palm Beach. Otwarte codziennie, także w niedzielę, od 8 do 19."]),
  G("tires-new-and-used-sign-pylon-west-palm-beach-los-paisas-02", 928, 1152,
    ["Letrero Tires New & Used en Military Trail", "Tires New & Used sign on Military Trail", "Szyld Tires New & Used przy Military Trail"],
    ["Letrero rojo de Los Paisas y letrero Tires New & Used sobre la llantera, bajo un cielo azul", "Red Los Paisas pole sign and Tires New & Used board above the tire shop under a blue sky", "Czerwony szyld Los Paisas i tablica Tires New & Used nad warsztatem pod błękitnym niebem"],
    ["En S Military Trl busca el letrero Tires New & Used: llantas nuevas y usadas.", "On S Military Trl, look for the Tires New & Used sign: new and used tires.", "Przy S Military Trl szukaj szyldu Tires New & Used: opony nowe i używane."]),
  G("tire-shop-parking-lot-s-military-trail-west-palm-beach-los-paisas-03", 1600, 1200,
    ["Estacionamiento de la llantera en Military Trail", "Tire shop parking lot on Military Trail", "Parking serwisu opon przy Military Trail"],
    ["Estacionamiento y entrada del taller Tire Shop en S Military Trl bajo un cielo nublado", "Parking lot and entrance of the Tire Shop building on S Military Trl under a cloudy sky", "Parking i wjazd do warsztatu Tire Shop przy S Military Trl pod zachmurzonym niebem"],
    ["Llegas, estacionas frente al taller y entras. No hace falta cita.", "Park right in front of the shop and walk in. No appointment needed.", "Parkujesz przed warsztatem i wchodzisz. Bez umawiania."]),
  G("tire-service-truck-west-palm-beach-los-paisas-04", 1197, 1600,
    ["Camión de servicio de Los Paisas", "Los Paisas service truck", "Ciężarówka serwisowa Los Paisas"],
    ["Camión blanco de caja de Los Paisas Tires Shop estacionado en el lote del taller", "White Los Paisas Tires Shop box truck parked in the shop lot", "Biała ciężarówka z zabudową Los Paisas Tires Shop na placu warsztatu"],
    ["Con este camión hacemos servicio de llantas a domicilio en Palm Beach County.", "This is the truck we use for mobile tire service in Palm Beach County.", "Tą ciężarówką jeździmy do klientów z mobilnym serwisem opon w Palm Beach County."]),
  G("los-paisas-truck-door-decal-west-palm-beach-05", 1197, 1600,
    ["Calcomanía de Los Paisas en el camión", "Los Paisas decal on the shop truck", "Naklejka Los Paisas na ciężarówce"],
    ["Puerta del camión con la calcomanía de Los Paisas Tires Shop, el teléfono y la dirección en S Military Trail", "Truck door with the Los Paisas Tires Shop decal, phone number and S Military Trail address", "Drzwi ciężarówki z naklejką Los Paisas Tires Shop, telefonem i adresem przy S Military Trail"],
    ["En la calcomanía está el (561) 429-4041 y Se Habla Español.", "The decal shows (561) 429-4041 and that we speak Spanish.", "Na naklejce jest (561) 429-4041 i informacja, że mówimy po hiszpańsku."]),
  G("team-member-new-tires-rack-west-palm-beach-los-paisas-06", 1600, 1200,
    ["Técnico junto al estante de llantas nuevas", "Team member by the new tire rack", "Mechanik przy regale z nowymi oponami"],
    ["Técnico de Los Paisas junto a un estante de cuatro niveles lleno de llantas nuevas con etiquetas naranjas", "Los Paisas team member standing by a four-level rack of new tires with orange labels", "Mechanik Los Paisas przy czteropoziomowym regale pełnym nowych opon z pomarańczowymi etykietami"],
    ["En el taller te ayudamos a encontrar la medida que necesitas.", "In the shop, we help you find the size you need.", "W warsztacie pomożemy dobrać potrzebny rozmiar."]),
  G("new-tires-racks-wheel-balancer-west-palm-beach-los-paisas-07", 1600, 1200,
    ["Estantes de llantas nuevas y balanceadora", "New tire racks and wheel balancer", "Regały z nowymi oponami i wyważarka"],
    ["Dos estantes de llantas nuevas dentro del taller y una balanceadora roja al fondo", "Two racks of new tires inside the shop with a red wheel balancer in the back", "Dwa regały z nowymi oponami w warsztacie i czerwona wyważarka w głębi"],
    ["Las llantas nuevas y el balanceo quedan en el mismo taller.", "New tires and wheel balancing happen in the same shop.", "Nowe opony i wyważanie są w tym samym warsztacie."]),
  G("new-passenger-tires-rack-west-palm-beach-los-paisas-08", 1600, 1200,
    ["Llantas nuevas para carro en el estante", "New passenger tires on the rack", "Nowe opony osobowe na regale"],
    ["Primer plano de llantas nuevas para carro en el estante, con etiquetas naranjas y el dibujo de la banda", "Close-up of new passenger tires on the rack with orange labels and visible tread", "Zbliżenie na nowe opony osobowe na regale, z pomarańczowymi etykietami i widocznym bieżnikiem"],
    ["Llantas nuevas Cosmo desde $120.", "New Cosmo tires from $120.", "Nowe opony Cosmo od $120."]),
  G("new-tires-rack-sizes-display-west-palm-beach-los-paisas-09", 1600, 1200,
    ["Estante de llantas nuevas visto de lado", "Side view of the new tire rack", "Bok regału z nowymi oponami"],
    ["Llantas nuevas con etiquetas naranjas en un estante que muestra la profundidad del taller", "New tires with orange labels on a rack that shows the depth of the shop", "Nowe opony z pomarańczowymi etykietami na regale ukazującym głębokość warsztatu"],
    ["Las llantas nuevas van ordenadas por medida en el taller.", "New tires are arranged by size in the shop.", "Nowe opony są ułożone według rozmiaru."]),
  G("new-all-terrain-tires-rack-west-palm-beach-los-paisas-10", 1200, 1600,
    ["Llantas nuevas todo terreno en el estante", "New all-terrain tires on the rack", "Nowe opony terenowe na regale"],
    ["Llantas nuevas con banda todo terreno y etiquetas naranjas en un estante metálico", "New all-terrain tires with orange labels on a metal rack", "Nowe opony terenowe z pomarańczowymi etykietami na metalowym regale"],
    ["También montamos llantas para SUV y camioneta.", "We also mount tires for SUVs and trucks.", "Montujemy też opony do SUV-ów i pickupów."]),
  G("new-tires-rack-and-tire-changer-west-palm-beach-los-paisas-11", 928, 1152,
    ["Desmontadora y estante en el taller", "Tire changer and rack in the bay", "Zmieniarka i regał w warsztacie"],
    ["Taller con estante de llantas, desmontadora y letreros bilingües para pagar en la oficina", "Shop bay with a tire rack, tire changer and bilingual signs to pay at the office", "Warsztat z regałem opon, zmieniarką i dwujęzycznymi napisami o płatności w biurze"],
    ["El taller atiende en inglés y en español.", "The shop serves you in English and in Spanish.", "W warsztacie obsłużymy cię po angielsku i po hiszpańsku."]),
  G("tire-mounting-machine-closeup-west-palm-beach-los-paisas-12", 1200, 1600,
    ["Montaje de llanta en la desmontadora", "Mounting a tire on the changer", "Montaż opony na zmieniarce"],
    ["Mano con guante guiando una llanta y un rin en la máquina de montaje", "Gloved hand guiding a tire and wheel on the mounting machine", "Dłoń w rękawicy prowadzi oponę i felgę na maszynie montażowej"],
    ["Hacemos el montaje y balanceo aquí mismo en el taller.", "We mount and balance the tire right here in the shop.", "Montaż i wyważanie robimy tu, na miejscu."]),
  G("tire-installation-service-bay-west-palm-beach-los-paisas-13", 1193, 1600,
    ["Instalación de llantas en el carro", "Installing tires on a customer's car", "Montaż opon w samochodzie klienta"],
    ["Técnico con sombrero ancho trabajando en la rueda de un carro plateado en el taller", "Technician in a wide hat working at the front wheel of a silver car in the bay", "Mechanik w szerokim kapeluszu pracuje przy przednim kole srebrnego auta"],
    ["Instalación de llantas en el carro, en el box del taller.", "Tire installation on the car, in the shop bay.", "Montaż opon w aucie, na stanowisku warsztatu."]),
  G("lug-nut-removal-tire-change-west-palm-beach-los-paisas-14", 900, 1600,
    ["Cambio de llanta: aflojando las tuercas", "Tire change: loosening the lug nuts", "Wymiana opony: odkręcanie nakrętek"],
    ["Técnico con camisa amarilla quitando las tuercas de la rueda de un carro plateado", "Technician in a yellow shirt removing the lug nuts from a silver car's wheel", "Mechanik w żółtej koszuli odkręca nakrętki koła srebrnego samochodu"],
    ["El primer paso del cambio es quitar la rueda del carro.", "The first step of a tire change is taking the wheel off the car.", "Pierwszy krok wymiany opony to zdjęcie koła z auta."]),
  G("tire-patch-repair-inside-tire-west-palm-beach-los-paisas-15", 900, 1600,
    ["Reparación de una llanta ponchada", "Flat tire repair from the inside", "Wulkanizacja: naprawa przebitej opony"],
    ["Técnico reparando una ponchadura desde el interior de la llanta", "Technician doing flat tire repair from the inside of the tire", "Mechanik naprawia przebitą oponę od środka"],
    ["Si la ponchadura se puede salvar, la reparamos aquí en el taller.", "If the puncture can be saved, we do the flat tire repair here in the shop.", "Jeśli przebicie da się uratować, zrobimy wulkanizację na miejscu."]),
  G("tire-leak-test-tank-west-palm-beach-los-paisas-16", 1193, 1600,
    ["Prueba de fugas en tanque de agua", "Water tank for finding tire leaks", "Zbiornik z wodą do szukania nieszczelności"],
    ["Tanque de agua para detectar fugas, con llantas alrededor en el patio del taller", "Water tank used to find tire leaks, with tires around it in the shop yard", "Zbiornik z wodą do wykrywania nieszczelności, w otoczeniu opon na placu warsztatu"],
    ["Metemos la llanta en el agua para ver de dónde sale el aire.", "We put the tire in the water to see where the air is escaping.", "Wkładamy oponę do wody, żeby zobaczyć, skąd uchodzi powietrze."]),
  G("wheel-alignment-rack-bay-west-palm-beach-los-paisas-17", 1600, 1200,
    ["Alineación de un carro en el taller", "Wheel alignment on the shop rack", "Ustawianie geometrii na stanowisku"],
    ["Carro elevado en el rack de alineación con rampas amarillas y llantas usadas a un lado", "Car raised on the wheel alignment rack with yellow ramps and used tires to the side", "Auto uniesione na stanowisku do geometrii z żółtymi najazdami i oponami używanymi z boku"],
    ["Hacemos la alineación en este rack, aquí en el taller.", "We do the wheel alignment on this rack, here in the shop.", "Ustawianie geometrii robimy na tym stanowisku, na miejscu."]),
  G("used-tires-stacked-inside-shop-west-palm-beach-los-paisas-18", 1600, 1200,
    ["Llantas usadas apiladas en el taller", "Used tires stacked inside the shop", "Używane opony ułożone w warsztacie"],
    ["Pilas de llantas usadas dentro del taller, frente a un estante", "Stacks of used tires inside the shop, in front of a rack", "Stosy używanych opon wewnątrz warsztatu, przed regałem"],
    ["Llantas usadas desde $65, con montaje y balanceo incluidos.", "Used tires from $65 with mounting and balancing included.", "Opony używane od $65 z montażem i wyważaniem w cenie."]),
  G("used-tires-sizes-marked-west-palm-beach-los-paisas-19", 1200, 1600,
    ["Llantas usadas con la medida anotada", "Used tires with sizes written on them", "Używane opony z zapisanym rozmiarem"],
    ["Pilas de llantas usadas con las medidas escritas a mano en el costado", "Stacks of used tires with sizes handwritten on the sidewalls", "Stosy używanych opon z rozmiarami zapisanymi ręcznie na bokach"],
    ["Buscas llantas baratas: la medida está escrita a mano en cada una.", "Looking for cheap tires: the size is written by hand on each one.", "Szukasz tanich opon: rozmiar jest zapisany ręcznie na każdej."]),
  G("used-tires-storage-room-west-palm-beach-los-paisas-20", 1600, 1200,
    ["Depósito de llantas usadas del taller", "Used tire storage in the shop", "Magazyn opon używanych w warsztacie"],
    ["Cuarto de almacenamiento con pilas de gomas usadas en el taller", "Storage room with stacks of used tires in the shop", "Pomieszczenie magazynowe ze stosami używanych opon"],
    ["Parte de las gomas usadas que revisamos antes de montarlas.", "Some of the used tires we inspect before mounting them.", "Część używanych opon, które sprawdzamy przed montażem."]),
  G("used-all-terrain-tires-yard-west-palm-beach-los-paisas-21", 1600, 1200,
    ["Llantas usadas todo terreno en el patio", "Used all-terrain tires in the yard", "Używane opony terenowe na placu"],
    ["Llantas usadas todo terreno apiladas sobre tarimas al aire libre en el patio del taller", "Used all-terrain tires stacked on pallets outdoors in the shop yard", "Używane opony terenowe ułożone na paletach na zewnątrz, na placu warsztatu"],
    ["También hay llantas usadas para SUV y camioneta, apiladas en el patio.", "There are also used tires for SUVs and trucks, stacked in the yard.", "Na placu są też używane opony do SUV-ów i pickupów."]),
  G("wheel-balancing-west-palm-beach-los-paisas-08", 1440, 2560,
    ["Balanceo de rueda en la máquina", "Wheel on the balancing machine", "Koło na wyważarce"],
    ["Rueda montada en la máquina de balanceo con su pantalla digital en el taller", "Wheel mounted on the balancing machine with its digital display in the shop", "Koło zamocowane na wyważarce z cyfrowym wyświetlaczem w warsztacie"],
    ["El montaje y balanceo van incluidos cuando compras la llanta con nosotros.", "Mount and balance are included when you buy the tire from us.", "Montaż i wyważanie są w cenie, gdy kupujesz u nas oponę."]),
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
    h1: "Fotos de nuestra llantera en West Palm Beach",
    intro: `Fotos reales de Los Paisas Tires Shop, la llantera en ${BUSINESS.address}: la fachada, las llantas usadas y nuevas, el montaje, el balanceo y la reparación.`,
    intro2: "Llantas usadas desde $65 con montaje y balanceo incluidos. Llantas nuevas Cosmo desde $120.",
    gridLabel: "Fotos de Los Paisas Tires Shop",
    openFull: "Abrir la foto en tamaño completo",
    moreHeading: "Qué hacemos en el taller",
    more: "¿Quieres ver cómo trabajamos? Mira [llantas usadas](/servicios/llantas-usadas), [llantas nuevas](/servicios/llantas-nuevas), [balanceo](/servicios/balanceo), [reparación de llantas](/servicios/reparacion-de-llantas) y [servicio móvil](/servicios/servicio-movil), o pasa por el taller: [cómo llegar](/ubicacion).",
    name: "Fotos del taller de llantas Los Paisas en West Palm Beach",
    description: "Galería de fotos de Los Paisas Tires Shop, llantera en West Palm Beach: fachada en S Military Trl, llantas usadas y nuevas, montaje, balanceo, reparación y alineación.",
  },
  en: {
    crumb: "Gallery",
    h1: "Tire shop photos in West Palm Beach",
    intro: `Real photos of Los Paisas Tires Shop at ${BUSINESS.address}: the storefront, used and new tires, mounting, balancing and repairs.`,
    intro2: "Used tires from $65 with mounting and balancing included. New Cosmo tires from $120.",
    gridLabel: "Photos of Los Paisas Tires Shop",
    openFull: "Open the full-size photo",
    moreHeading: "What we do in the shop",
    more: "Want to see how we work? Check [used tires](/en/services/used-tires), [new tires](/en/services/new-tires), [tire balancing](/en/services/tire-balancing), [tire repair](/en/services/tire-repair) and [mobile tire service](/en/services/mobile-tire-service), or stop by: [directions](/en/location).",
    name: "Tire shop photos of Los Paisas in West Palm Beach",
    description: "Photo gallery of Los Paisas Tires Shop in West Palm Beach: storefront on S Military Trl, used and new tires, mount and balance, flat tire repair and wheel alignment.",
  },
  pl: {
    crumb: "Galeria",
    h1: "Zdjęcia serwisu opon w West Palm Beach",
    intro: `Prawdziwe zdjęcia Los Paisas Tires Shop przy ${BUSINESS.address}: fasada, opony używane i nowe, montaż, wyważanie i naprawa.`,
    intro2: "Opony używane od $65 z montażem i wyważaniem w cenie. Nowe opony Cosmo od $120.",
    gridLabel: "Zdjęcia Los Paisas Tires Shop",
    openFull: "Otwórz zdjęcie w pełnym rozmiarze",
    moreHeading: "Co robimy w warsztacie",
    more: "Chcesz zobaczyć, jak pracujemy? Zajrzyj do [opon używanych](/pl/uslugi/uzywane-opony), [nowych opon](/pl/uslugi/nowe-opony), [wyważania kół](/pl/uslugi/wywazanie-kol), [naprawy opon](/pl/uslugi/naprawa-opon) i [serwisu mobilnego](/pl/uslugi/mobilny-serwis-opon) albo wpadnij do nas: [jak dojechać](/pl/lokalizacja).",
    name: "Zdjęcia serwisu opon Los Paisas w West Palm Beach",
    description: "Galeria zdjęć Los Paisas Tires Shop w West Palm Beach: fasada przy S Military Trl, opony używane i nowe, montaż, wyważanie, wulkanizacja i ustawianie geometrii.",
  },
};


/** A gallery item as a `Photo` (full-size file; use asThumb/asCard for the 480/800 copies). Lookup by file-name prefix. */
export function galleryPhoto(basePrefix: string): Photo | undefined {
  const item = GALLERY_ITEMS.find((g) => g.base.startsWith(basePrefix));
  return item ? { src: galleryFile(item), width: item.width, height: item.height, alt: item.alt } : undefined;
}

/** Frames for the homepage gallery strip ("Taller de Día" sketch). None of them is used elsewhere on home
 * (hero, price tags, services, steps, reviews, about, FAQ each have their own real frame). */
export const GALLERY_STRIP: GalleryItem[] = [
  "tire-installation-service-bay",
  "new-tires-rack-and-tire-changer",
  "lug-nut-removal-tire-change",
  "new-all-terrain-tires-rack",
  "tire-leak-test-tank",
  "used-all-terrain-tires-yard",
]
  .map((prefix) => GALLERY_ITEMS.find((g) => g.base.startsWith(prefix)))
  .filter((g): g is GalleryItem => Boolean(g));
