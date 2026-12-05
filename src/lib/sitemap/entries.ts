import { getAllPosts, postModifiedDate } from "@/lib/blog";
import { getAllLocalPages } from "@/lib/local-pages";
import { GALLERY_ITEMS, galleryFile } from "@/lib/gallery";
import { blogPath, galleryPath, homePath, languageAlternates, LOCALES, PAGE_GROUPS, privacyPath, servicesPath, type Locale } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

/** Last content change of home / hub / location / contact pages. Bump when they change. */
const SITE_PAGES_UPDATED = "2026-11-19";

/** Gallery published 2026-12-05; bump when photos change. */
const GALLERY_UPDATED = "2026-12-05";

const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** One entry per page per language (es, en, pl), each with the full hreflang set (es = x-default). */
export type SitemapSection = "pages" | "services" | "blog";

export interface SitemapEntry {
  url: string;
  lastModified?: Date;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  section: SitemapSection;
  languages: Record<string, string>;
  /** Absolute image URLs for the Google image sitemap extension (gallery pages). */
  images?: string[];
}

function sectionFor(esPath: string): SitemapSection {
  if (esPath.startsWith(`${servicesPath("es")}/`)) return "services";
  if (esPath === blogPath("es") || esPath.startsWith(`${blogPath("es")}/`)) return "blog";
  return "pages";
}

export function sitemapEntries(): SitemapEntry[] {
  const posts = getAllPosts();
  const localPages = getAllLocalPages();

  // Only real content dates: posts use `updated`/`date`, listings their newest post,
  // service/city pages their `updated` field. Others omit lastModified rather than fake "now".
  const lastModified = (path: string, locale: Locale): Date | undefined => {
    const post = posts.find((p) => p.locale === locale && blogPath(locale, p.slug) === path);
    if (post) return new Date(postModifiedDate(post));
    if (path === blogPath(locale)) {
      const dates = posts.filter((p) => p.locale === locale).map(postModifiedDate).sort();
      return dates.length ? new Date(dates[dates.length - 1]) : undefined;
    }
    const page = localPages.find((p) => p.path === path);
    if (page?.updated) return new Date(page.updated);
    // Privacy policy published 2026-11-29.
    if (path === privacyPath(locale)) return new Date("2026-11-29");
    if (path === galleryPath(locale)) return new Date(GALLERY_UPDATED);
    // Home, hubs, location and contact: date of their last real content change.
    return new Date(SITE_PAGES_UPDATED);
  };

  const priority = (group: (typeof PAGE_GROUPS)[number]): number => {
    if (group.es === homePath("es")) return 1;
    if (group.es === servicesPath("es")) return 0.9;
    if (group.es.startsWith(`${servicesPath("es")}/`)) return group.es.split("/").length > 3 ? 0.6 : 0.85;
    if (group.es.startsWith(`${blogPath("es")}/`)) return 0.7;
    return 0.8;
  };

  // Blog article groups: only languages whose post is published (scheduled / future date
  // translations stay out of the sitemap and hreflang until their own date).
  const liveLocales = (group: (typeof PAGE_GROUPS)[number]): Locale[] =>
    !group.es.startsWith(`${blogPath("es")}/`)
      ? LOCALES
      : LOCALES.filter((l) => posts.some((p) => p.locale === l && blogPath(l, p.slug) === group[l]));

  // A merged post can appear in two groups (same EN URL); list each URL once, first group wins.
  const seen = new Set<string>();
  return PAGE_GROUPS.flatMap((group) => {
    const live = liveLocales(group);
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(group, live)).map(([k, v]) => [k, abs(v)]),
    );
    return live.filter((locale) => !seen.has(group[locale]) && (seen.add(group[locale]), true)).map((locale) => {
      const modified = lastModified(group[locale], locale);
      return {
        url: abs(group[locale]),
        ...(modified ? { lastModified: modified } : {}),
        changeFrequency: group.es === "/" || group.es === blogPath("es") ? ("weekly" as const) : ("monthly" as const),
        priority: priority(group),
        section: sectionFor(group.es),
        languages,
        ...(group.es === galleryPath("es") ? { images: GALLERY_ITEMS.map((i) => abs(galleryFile(i))) } : {}),
      };
    });
  });
}
