import type { ReactNode } from "react";
import Link from "next/link";
import BlogShell from "@/components/BlogShell";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { getDictionary } from "@/lib/i18n";
import { PRIVACY } from "@/lib/privacy";
import { homePath, privacyPath, type Locale } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

/** Renders [label](url) markers as links (internal or external). */
function withLinks(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const href = match[2];
    const external = href.startsWith("http://") || href.startsWith("https://");
    out.push(
      external ? (
        <a key={match.index} href={href} target="_blank" rel="noopener noreferrer">
          {match[1]}
        </a>
      ) : (
        <Link key={match.index} href={href}>
          {match[1]}
        </Link>
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function PrivacyPolicy({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const copy = PRIVACY[locale];
  const path = privacyPath(locale);

  return (
    <BlogShell locale={locale}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, url: absoluteUrl(homePath(locale)) },
          { name: copy.crumb, url: absoluteUrl(path) },
        ])}
      />
      <PageHero
        locale={locale}
        crumbs={[{ name: t.nav.home, href: homePath(locale) }, { name: copy.crumb }]}
        breadcrumbLabel={t.a11y.breadcrumb}
        title={copy.title}
        titleId="privacy-heading"
        intro={<p className="mt-4 max-w-2xl text-base text-white/75">{copy.updated}</p>}
      />
      <article className="section-pad-after-hero" aria-labelledby="privacy-heading">
        <div className="container-site max-w-3xl">
          <div className="blog-prose max-w-none">
            <p>{copy.intro}</p>
            {copy.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.blocks.map((block, index) =>
                  block.type === "ul" ? (
                    <ul key={index}>
                      {block.items.map((item) => (
                        <li key={item.slice(0, 48)}>{withLinks(item)}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={index}>{withLinks(block.text)}</p>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </article>
    </BlogShell>
  );
}
