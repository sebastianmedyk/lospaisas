import { BUSINESS } from "@/lib/constants";
import { GALLERY_COPY, GALLERY_ITEMS, galleryFile } from "@/lib/gallery";
import { galleryPath, IN_LANGUAGE, type Locale } from "@/lib/routes";
import { absoluteUrl, SITE_URL } from "@/lib/site";

/**
 * ImageGallery + one ImageObject per photo. No review / AggregateRating markup, no prices.
 * Images are the shop's own photos; creator and copyright holder are the business.
 */
export function galleryJsonLd(locale: Locale) {
  const c = GALLERY_COPY[locale];
  const pageUrl = absoluteUrl(galleryPath(locale));
  const business = { "@type": "TireShop", "@id": `${SITE_URL}/#business`, name: BUSINESS.name };
  const images = GALLERY_ITEMS.map((item) => ({
    "@type": "ImageObject",
    "@id": `${pageUrl}#${item.base}`,
    contentUrl: absoluteUrl(galleryFile(item)),
    url: absoluteUrl(galleryFile(item)),
    thumbnailUrl: absoluteUrl(galleryFile(item, 480)),
    name: item.title[locale],
    caption: item.caption[locale],
    description: item.alt[locale],
    width: item.width,
    height: item.height,
    encodingFormat: "image/webp",
    inLanguage: IN_LANGUAGE[locale],
    creator: business,
    creditText: BUSINESS.name,
    copyrightHolder: business,
    copyrightNotice: `© ${BUSINESS.name}`,
    contentLocation: { "@type": "Place", name: `${BUSINESS.addressLocality}, ${BUSINESS.addressRegion}` },
  }));
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${pageUrl}#gallery`,
    url: pageUrl,
    name: c.name,
    description: c.description,
    inLanguage: IN_LANGUAGE[locale],
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
    mainEntityOfPage: pageUrl,
    primaryImageOfPage: { "@id": images[0]["@id"] },
    image: images,
    hasPart: images.map((i) => ({ "@id": i["@id"] })),
  };
}
