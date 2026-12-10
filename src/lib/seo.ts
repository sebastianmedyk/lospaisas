import { BUSINESS, LOGO_PATH, SHOP_PHOTOS } from "@/lib/constants";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { IN_LANGUAGE, type Locale } from "@/lib/routes";
import { NEW_TIRES, NEW_TIRE_MAX_PRICE, NEW_TIRE_MIN_PRICE } from "@/lib/new-tire-catalog";

export const AREA_SERVED = [
  "West Palm Beach",
  "Greenacres",
  "Palm Springs",
  "Lake Worth Beach",
  "Palm Beach County",
] as const;

/** Verified Google Maps / GBP pin for 1114 S Military Trl */
export const GEO = {
  latitude: BUSINESS.geo.latitude,
  longitude: BUSINESS.geo.longitude,
} as const;

export const SERVICE_OFFERS = [
  {
    name: "New Tires",
    description:
      "New tires matched to the vehicle at Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415.",
    url: "/en/services/new-tires",
  },
  {
    name: "Used Tires",
    description:
      "Checked used tires at Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415.",
    url: "/en/services/used-tires",
  },
  {
    name: "Wheel Alignment",
    description:
      "Precision wheel alignment (geometría) for safer handling and even tire wear on the S Military Trl corridor in West Palm Beach.",
    url: "/en/services/wheel-alignment",
  },
  {
    name: "Tire Balancing",
    description:
      "Wheel balancing with no hidden fees at Los Paisas Tires Shop in West Palm Beach.",
    url: "/en/services/tire-balancing",
  },
  {
    name: "Tire Repair & Vulcanization",
    description:
      "Professional tire repair and vulcanization to get West Palm Beach and Palm Beach County drivers back on the road safely.",
    url: "/en/services/tire-repair",
  },
  {
    name: "Install Customer Tires",
    description:
      "Mount and install tires you already purchased — careful install by the Los Paisas Tires Shop team on S Military Trl.",
    url: "/en/services/tire-installation",
  },
  {
    name: "Mobile Tire Service Across Palm Beach County",
    description:
      "Mobile tire service across Palm Beach County from 1114 S Military Trl, covering West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach, and nearby.",
    url: "/en/services/mobile-tire-service",
  },
] as const;

function postalAddress() {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.addressLocality,
    addressRegion: BUSINESS.addressRegion,
    postalCode: BUSINESS.postalCode,
    addressCountry: BUSINESS.addressCountry,
  };
}

function openingHoursSpec() {
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ] as const;
  return days.map((dayOfWeek) => ({
    "@type": "OpeningHoursSpecification" as const,
    dayOfWeek,
    opens: "08:00",
    closes: "19:00",
  }));
}

function organizationPublisher() {
  return {
    "@type": "Organization" as const,
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject" as const,
      url: absoluteUrl(LOGO_PATH),
      width: 512,
      height: 512,
    },
  };
}

function servicePriceSpec(name: string) {
  if (name === "Used Tires") {
    return { priceSpecification: { "@type": "PriceSpecification", minPrice: 65, priceCurrency: "USD" } };
  }
  if (name === "New Tires") {
    return {
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: NEW_TIRE_MIN_PRICE,
        maxPrice: NEW_TIRE_MAX_PRICE,
        priceCurrency: "USD",
      },
    };
  }
  return {};
}

const OFFER_DESCRIPTION: Record<Locale, (size: string) => string> = {
  en: (size) => `New Cosmo tire ${size}, mounting and balancing included`,
  es: (size) => `Llanta nueva Cosmo ${size}, montaje y balanceo incluidos`,
  pl: (size) => `Nowa opona Cosmo ${size}, montaż i wyważanie w cenie`,
};

/** AggregateOffer + one Offer per catalog size. Only for the new-tires pages, which show the full table. */
export function newTireOffersJsonLd(pageUrl: string, locale: Locale = "en") {
  const describe = OFFER_DESCRIPTION[locale];
  return {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: NEW_TIRE_MIN_PRICE,
    highPrice: NEW_TIRE_MAX_PRICE,
    offerCount: NEW_TIRES.length,
    url: pageUrl,
    seller: { "@id": `${SITE_URL}/#business` },
    offers: NEW_TIRES.map((t) => ({
      "@type": "Offer",
      name: `Cosmo ${t.size} new tire`,
      price: t.price,
      priceCurrency: "USD",
      url: pageUrl,
      sku: t.ref,
      description: describe(t.size),
    })),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["TireShop", "AutomotiveBusiness", "LocalBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    description:
      "Los Paisas Tires Shop at 1114 S Military Trl, West Palm Beach, FL 33415 — new & used tires, alignment, balancing with no hidden fees, tire repair & vulcanization, customer tire install, air (tire inflation), rim cleaning, and mobile service across Palm Beach County. Approximate job times depend on how busy the shop is. Financing through Snap (online form, credit decision about 15 minutes). Cash, credit, debit, and NFC accepted. Walk-ins welcome. Open 7 days, 8:00 AM–7:00 PM including Sunday. Call (561) 429-4041.",
    logo: absoluteUrl(LOGO_PATH),
    image: [
      ...SHOP_PHOTOS.map((p) => absoluteUrl(p)),
      absoluteUrl("/brand/promo-sunday.jpg"),
      absoluteUrl("/brand/promo-trust.jpg"),
      absoluteUrl("/brand/promo-balanceo.jpg"),
    ],
    url: SITE_URL,
    telephone: BUSINESS.phoneE164,
    priceRange: "$$",
    currenciesAccepted: "USD",
    paymentAccepted: "Cash, Credit Card, Debit Card, NFC",
    address: postalAddress(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: GEO.latitude,
      longitude: GEO.longitude,
    },
    openingHoursSpecification: openingHoursSpec(),
    sameAs: [
      BUSINESS.instagramShop,
      BUSINESS.instagram,
      BUSINESS.facebook,
      BUSINESS.tiktok,
      BUSINESS.mapsUrl,
      BUSINESS.mapsPlaceUrl,
      BUSINESS.mapsCidUrl,
    ],
    areaServed: [
      ...AREA_SERVED.map((name) => ({
        "@type": "City",
        name,
      })),
      {
        "@type": "AdministrativeArea",
        name: "Palm Beach County",
      },
    ],
    hasMap: BUSINESS.mapsPlaceUrl,
    knowsLanguage: ["es", "en"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tire services at Los Paisas Tires Shop",
      itemListElement: SERVICE_OFFERS.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        ...servicePriceSpec(service.name),
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: AREA_SERVED.map((name) => ({
            "@type": "City",
            name,
          })),
        },
      })),
    },
    makesOffer: SERVICE_OFFERS.map((service) => ({
      "@type": "Offer",
      ...servicePriceSpec(service.name),
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        provider: { "@id": `${SITE_URL}/#business` },
      },
    })),
  };
}

/** Standalone Service schemas for homepage injection */
export function serviceJsonLdList() {
  return SERVICE_OFFERS.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "TireShop",
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS.name,
      telephone: BUSINESS.phoneE164,
      address: postalAddress(),
    },
    areaServed: AREA_SERVED.map((name) => ({
      "@type": "City",
      name,
    })),
    url: absoluteUrl(service.url),
  }));
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BUSINESS.name,
    url: SITE_URL,
    inLanguage: ["es-US", "en-US", "pl-PL"],
    description:
      "Official website for Los Paisas Tires Shop — new & used tires, alignment, balancing, repair & vulcanization on S Military Trl, West Palm Beach, FL.",
    publisher: organizationPublisher(),
    about: { "@id": `${SITE_URL}/#business` },
  };
}

export type FaqItem = { question: string; answer: string };

export function faqPageJsonLd(faqs: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  date: string;
  /** Last real content update; defaults to `date`. */
  dateModified?: string;
  url: string;
  locale: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.date,
    dateModified: input.dateModified || input.date,
    inLanguage: IN_LANGUAGE[input.locale],
    image: [absoluteUrl("/brand/promo-sunday.jpg")],
    author: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: SITE_URL,
    },
    publisher: organizationPublisher(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": input.url,
    },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** HowTo: flat tire on Sunday in West Palm Beach — EN, homepage / GEO citation */
export function flatTireSundayHowToJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "What to do if you get a flat tire on Sunday in West Palm Beach",
    description:
      "Step-by-step guide to get a flat tire fixed on Sunday at Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415 — open 8:00 AM–7:00 PM every day including Sunday.",
    inLanguage: "en-US",
    supply: [
      {
        "@type": "HowToSupply",
        name: "Your vehicle with a flat or damaged tire",
      },
    ],
    tool: [
      {
        "@type": "HowToTool",
        name: "Phone or WhatsApp to reach Los Paisas Tires Shop",
      },
    ],
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Call or WhatsApp the shop",
        text: "Call or WhatsApp Los Paisas Tires Shop at (561) 429-4041. Confirm you need tire repair, vulcanization, a new or used tire, or an install — and whether you can drive in or need mobile service across Palm Beach County.",
        url: absoluteUrl("/en/contact"),
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Come in or request mobile service",
        text: "Drive to 1114 S Military Trl, West Palm Beach, FL 33415 if the vehicle is safe to move. If not, ask about mobile tire service across Palm Beach County, covering West Palm Beach and nearby cities.",
        url: absoluteUrl("/en/location"),
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Get repair, vulcanization, or a replacement tire",
        text: "The Los Paisas Tires Shop team inspects the tire and repairs or vulcanizes when possible, or mounts a new or used tire, installs customer-owned tires, and balances as needed with no hidden fees. Open Sunday 8:00 AM–7:00 PM — same hours as every other day.",
        url: absoluteUrl("/en/services/tire-repair"),
      },
    ],
  };
}

/** Service node for a dedicated service or city URL. No aggregateRating. */
export function pageServiceJsonLd(input: {
  name: string;
  description: string;
  url: string;
  areaServed: readonly string[];
  /** Optional offers (e.g. newTireOffersJsonLd) — only when the same prices are visible on the page. */
  offers?: Record<string, unknown>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    ...(input.offers ? { offers: input.offers } : {}),
    name: input.name,
    description: input.description,
    url: input.url,
    provider: {
      "@type": "TireShop",
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS.name,
      telephone: BUSINESS.phoneE164,
      url: SITE_URL,
      address: postalAddress(),
      geo: {
        "@type": "GeoCoordinates",
        latitude: GEO.latitude,
        longitude: GEO.longitude,
      },
      openingHoursSpecification: openingHoursSpec(),
    },
    areaServed: input.areaServed.map((name) => ({
      "@type": "City",
      name,
    })),
  };
}
