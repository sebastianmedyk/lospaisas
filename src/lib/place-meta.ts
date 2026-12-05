import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { catalogPath, contactPath, galleryPath, languageAlternates, LOCALES, locationPath, OG_LOCALE } from "@/lib/routes";
import { GALLERY_OG } from "@/lib/gallery";
import { absoluteUrl } from "@/lib/site";

const OG = {
  url: "/brand/promo-sunday.jpg",
  width: 1200,
  height: 900,
} as const;

const COPY = {
  location: {
    en: {
      title: "Tire Shop on S Military Trl, West Palm Beach – Open Sunday",
      description:
        "Tire shop at 1114 S Military Trl, West Palm Beach, FL 33415, open 7 days incl. Sunday, 8 AM–7 PM. Used tires from $65, new Cosmo from $120. Call (561) 429-4041.",
      ogAlt: "Los Paisas Tires Shop map — S Military Trl, West Palm Beach",
    },
    es: {
      title: "Ubicación del taller en West Palm Beach | Los Paisas",
      description:
        "Los Paisas Tires Shop en 1114 S Military Trl, West Palm Beach, FL 33415. Lun–dom 8:00 AM–7:00 PM. Domicilio en Palm Beach County. Llama al (561) 429-4041.",
      ogAlt: "Mapa de Los Paisas Tires Shop — S Military Trl, West Palm Beach",
    },
    pl: {
      title: "Lokalizacja warsztatu w West Palm Beach | Los Paisas Tires",
      description:
        "Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415. Otwarte codziennie 8 AM–7 PM. Dojazd w Palm Beach County. Zadzwoń: (561) 429-4041.",
      ogAlt: "Mapa Los Paisas Tires Shop — S Military Trl, West Palm Beach",
    },
  },
  contact: {
    en: {
      title: "Contact Los Paisas Tires Shop | West Palm Beach, FL",
      description:
        "Call (561) 429-4041, WhatsApp, or visit Los Paisas Tires Shop at 1114 S Military Trl, West Palm Beach, FL 33415. Open Mon–Sun 8:00 AM–7:00 PM.",
      ogAlt: "Contact Los Paisas Tires Shop on S Military Trl, West Palm Beach",
    },
    es: {
      title: "Contacto con Los Paisas Tires Shop | West Palm Beach",
      description:
        "Llama al (561) 429-4041, escribe por WhatsApp o visita Los Paisas Tires Shop en 1114 S Military Trl, West Palm Beach, FL 33415. Lun–dom 8:00 AM–7:00 PM.",
      ogAlt: "Contacto de Los Paisas Tires Shop en S Military Trl, West Palm Beach",
    },
    pl: {
      title: "Kontakt z Los Paisas Tires Shop | West Palm Beach, FL",
      description:
        "Zadzwoń pod (561) 429-4041, napisz na WhatsApp albo odwiedź Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415. Codziennie 8 AM–7 PM.",
      ogAlt: "Kontakt z Los Paisas Tires Shop przy S Military Trl, West Palm Beach",
    },
  },
} as const;

const CATALOG_COPY = {
  en: {
    title: "New Tire Prices from $120 – Cosmo Catalog | Los Paisas",
    description:
      "Cosmo new tire prices from $120 per tire, R15–R18 and SUV/LT. Mounting and balancing included. Call or WhatsApp to confirm your size is in stock.",
    ogAlt: "Cosmo new tire catalog at Los Paisas Tires Shop, West Palm Beach",
  },
  es: {
    title: "Precios de llantas nuevas desde $120 | Los Paisas",
    description:
      "Precios de llantas nuevas Cosmo desde $120 por llanta, R15–R18 y SUV/LT. Montaje y balanceo incluidos. Llama o escribe por WhatsApp por tu medida.",
    ogAlt: "Catálogo de llantas nuevas Cosmo en Los Paisas Tires Shop, West Palm Beach",
  },
  pl: {
    title: "Katalog nowych opon od $120 | Los Paisas Tires Shop, West Palm Beach",
    description:
      "Nowe opony Cosmo R15–R18, od $120 za oponę. Cena z katalogu obejmuje geometrię i wyważanie. Los Paisas Tires Shop, West Palm Beach. Zadzwoń lub napisz na WhatsApp: (561) 429-4041.",
    ogAlt: "Katalog nowych opon Cosmo w Los Paisas Tires Shop, West Palm Beach",
  },
} as const;

export function catalogMetadata(locale: Locale): Metadata {
  const copy = CATALOG_COPY[locale];
  const path = catalogPath(locale);
  const languages = languageAlternates({ es: catalogPath("es"), en: catalogPath("en"), pl: catalogPath("pl") });
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: { canonical: path, languages },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: absoluteUrl(path),
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: "Los Paisas Tires Shop",
      images: [{ ...OG, alt: copy.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [OG.url],
    },
  };
}

export function placeMetadata(kind: "location" | "contact", locale: Locale): Metadata {
  const copy = COPY[kind][locale];
  const path = kind === "location" ? locationPath(locale) : contactPath(locale);
  const fn = kind === "location" ? locationPath : contactPath;
  const languages = languageAlternates({ es: fn("es"), en: fn("en"), pl: fn("pl") });
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: {
      canonical: path,
      languages,
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: absoluteUrl(path),
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: "Los Paisas Tires Shop",
      images: [{ ...OG, alt: copy.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [OG.url],
    },
  };
}

const GALLERY_META = {
  en: {
    title: "Tire Shop Photos in West Palm Beach | Los Paisas Tires Shop",
    description:
      "Real photos of Los Paisas Tires Shop at 1114 S Military Trl, West Palm Beach: storefront, used and new tires, mount and balance, flat tire repair and alignment. Open Sunday. Used tires from $65 with mounting and balancing.",
    ogAlt: "Storefront of Los Paisas Tires Shop on S Military Trl, West Palm Beach",
  },
  es: {
    title: "Fotos del taller de llantas en West Palm Beach | Los Paisas",
    description:
      "Fotos reales de Los Paisas Tires Shop, llantera en 1114 S Military Trl, West Palm Beach: fachada, llantas usadas y nuevas, montaje, balanceo y reparación. Abierto también el domingo. Llantas usadas desde $65 con montaje y balanceo.",
    ogAlt: "Fachada de la llantera Los Paisas Tires Shop en S Military Trl, West Palm Beach",
  },
  pl: {
    title: "Zdjęcia serwisu opon w West Palm Beach | Los Paisas",
    description:
      "Prawdziwe zdjęcia Los Paisas Tires Shop przy 1114 S Military Trl w West Palm Beach: fasada, opony używane i nowe, montaż, wyważanie i wulkanizacja. Otwarte też w niedzielę. Opony używane od $65 z montażem i wyważaniem.",
    ogAlt: "Fasada serwisu opon Los Paisas Tires Shop przy S Military Trl, West Palm Beach",
  },
} as const;

export function galleryMetadata(locale: Locale): Metadata {
  const copy = GALLERY_META[locale];
  const path = galleryPath(locale);
  const languages = languageAlternates({ es: galleryPath("es"), en: galleryPath("en"), pl: galleryPath("pl") });
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: { canonical: path, languages },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: absoluteUrl(path),
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: "Los Paisas Tires Shop",
      images: [{ ...GALLERY_OG, alt: copy.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [GALLERY_OG.url],
    },
  };
}
