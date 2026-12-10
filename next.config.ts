import type { NextConfig } from "next";
import { BLOG_SLUGS, SERVICE_SLUGS } from "./src/lib/routes";

/*
 * URL scheme (2026-10): ES at the root, EN under /en, PL under /pl.
 * Every old URL 301s straight to its final target (no chains).
 * Not redirectable: the old EN home "/" and EN blog index "/blog" are now the ES pages.
 */
const EN_SERVICE = SERVICE_SLUGS.map((s) => s.en);
const ES_SERVICE = SERVICE_SLUGS.map((s) => s.es);
const MOBILE = { en: "mobile-tire-service", es: "servicio-movil" };

const REDIRECTS: { source: string; destination: string }[] = [
  // Old EN root pages -> /en
  { source: "/services", destination: "/en/services" },
  { source: "/services/:path*", destination: "/en/services/:path*" },
  { source: "/location", destination: "/en/location" },
  { source: "/contact", destination: "/en/contact" },
  ...BLOG_SLUGS.map((s) => ({ source: `/blog/${s.en}`, destination: `/en/blog/${s.en}` })),
  // Old ES /es pages -> root
  { source: "/es", destination: "/" },
  { source: "/es/servicios", destination: "/servicios" },
  { source: "/es/servicios/:path*", destination: "/servicios/:path*" },
  { source: "/es/ubicacion", destination: "/ubicacion" },
  { source: "/es/contacto", destination: "/contacto" },
  { source: "/es/blog", destination: "/blog" },
  { source: "/es/blog/:slug", destination: "/blog/:slug" },
  // Legacy flat service URLs -> final targets
  ...EN_SERVICE.map((slug) => ({ source: `/${slug}`, destination: `/en/services/${slug}` })),
  { source: `/${MOBILE.en}/:city`, destination: `/en/services/${MOBILE.en}/:city` },
  ...ES_SERVICE.map((slug) => ({ source: `/es/${slug}`, destination: `/servicios/${slug}` })),
  { source: `/es/${MOBILE.es}/:city`, destination: `/servicios/${MOBILE.es}/:city` },
  // 2026-11-23: EN DOT-date post merged into the Florida tire-life post
  { source: "/en/blog/tire-age-dot-date-florida-heat", destination: "/en/blog/do-modern-tires-last-only-2-to-4-years" },
  { source: "/blog/tire-age-dot-date-florida-heat", destination: "/en/blog/do-modern-tires-last-only-2-to-4-years" },
  // Old static-site index
  { source: "/index.html", destination: "/" },
  // Former design previews
  { source: "/preview/:path*", destination: "/" },
];

const SECURITY_HEADERS: { key: string; value: string }[] = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Report-Only first: GTM-NJ9WTKS4 (and tags it loads) can change. Enforce after a clean period.
  { key: "Content-Security-Policy-Report-Only", value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://ssl.google-analytics.com https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://analytics.google.com https://region1.google-analytics.com https://www.google.com https://*.google.com https://www.googleadservices.com https://*.googleadservices.com https://stats.g.doubleclick.net https://*.doubleclick.net https://pagead2.googlesyndication.com https://static.cloudflareinsights.com https://*.cloudflareinsights.com https://cloudflareinsights.com; frame-src 'self' https://www.googletagmanager.com https://www.google.com https://maps.google.com https://maps.googleapis.com; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests" },
];

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return REDIRECTS.map((item) => ({ ...item, statusCode: 301 }));
  },
  async headers() {
    // "/:path*" does not match the homepage in Next.js.
    return [
      { source: "/", headers: SECURITY_HEADERS },
      { source: "/:path*", headers: SECURITY_HEADERS },
    ];
  },
};

export default nextConfig;

// Enables Cloudflare bindings in `next dev` (OpenNext adapter).
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
