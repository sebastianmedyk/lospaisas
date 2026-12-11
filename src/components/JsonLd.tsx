"use client";

import { useServerInsertedHTML } from "next/navigation";

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

/*
 * Renders a JSON-LD block into <head> of the server HTML (not into <body>).
 * A plain <script> rendered by a page/layout stays where it is in the tree (body);
 * useServerInsertedHTML is the Next.js App Router hook that writes markup into the
 * HTML stream before </head> on the first flush (same path Next uses for its own
 * head tags). Works for SSG (build-time prerender), SSR and OpenNext/Cloudflare.
 * Callbacks run on every flush, so each instance emits its block only once.
 * Nothing is rendered in the React tree, so there is no copy in <body>.
 * Note: on client-side navigation the hook is a no-op (crawlers fetch full HTML).
 */
export default function JsonLd({ data }: JsonLdProps) {
  let done = false;
  useServerInsertedHTML(() => {
    if (done) return null;
    done = true;
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
    );
  });
  return null;
}
