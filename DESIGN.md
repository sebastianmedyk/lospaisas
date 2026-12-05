# Los Paisas Tires Shop: design system ("Taller de Día")

Source of truth for how the site looks. Tokens live in `tailwind.config.ts` (`dia.*` colors, `rounded-card`) and `src/app/globals.css` (the "Taller de Día" component layer); components in `src/components`. Change a value there first, then update this file.

Principles: daylight instead of a dark sign. A price tag in a tire shop: paper, black ink, a yellow marker and a red price sticker. Huge flat uppercase type for headings and prices, a plain neutral face for everything else. Real shop photos lead the hero and every card. Color only where it means something: prices, the open-now signal, the WhatsApp action. Content is always visible: no scroll reveals, no carousels, no effects.

## 1. Color

| Token | Value | Tailwind | Use |
|---|---|---|---|
| Paper | `#F6F1E6` | `bg-dia-paper` | Page ground, alternating section ground. |
| Card | `#FFFFFF` | `bg-white` / `dia-card` | Cards, alternating section ground. |
| Ink | `#111111` | `dia-ink` | Text, headings, primary button, card outlines. |
| Ink 2 | `#4A4A4A` | `dia-ink-2` | Secondary text. Never lighter. |
| Yellow | `#F4C20D` | `dia-yellow` | Marker under a key word, the "Steps" band, the CTA band, star pills. Text on it is always ink. |
| Red | `#E01E1E` | `dia-red` | The round price sticker, the "Used" tag, the used price. Fills and large text only. |
| Red (text) | `#B3120F` | `dia-red-text` | Red text below 24px on white or paper ("Google review", step numbers). |
| Night | `#0D0D0D` | `dia-night` | Footer only (the one dark band), with a 4px yellow top rule. |
| WhatsApp | `#157F3F` | `dia-wa` | WhatsApp button and the open-now dot. The only green. |

Each section sets its own ground (paper / white / yellow), so pages outside the light theme still work on the old dark body. Home rhythm: hero paper, prices white, services paper, steps yellow, gallery white, reviews paper, about white, key facts paper, FAQ white, location paper, footer night.

### Contrast (WCAG 2.1, computed from the hex values)

| Foreground on background | Ratio | Verdict |
|---|---|---|
| Ink on paper | 16.76 | AAA (main text) |
| Ink on white | 18.88 | AAA |
| Ink 2 on paper | 7.87 | AAA, secondary text |
| Ink 2 on white | 8.86 | AAA |
| Ink on yellow | 11.30 | AAA |
| Ink 2 on yellow | 5.30 | AA |
| White on red (sticker, Used tag) | 4.80 | AA |
| Red `#E01E1E` on white | 4.80 | AA; used for display-size prices only |
| Red text `#B3120F` on white | 6.98 | AA |
| White on WhatsApp green | 5.07 | AA (`#1FA855` 3.09 and `#168A44` 4.42 fail) |
| White on ink (primary button) | 18.88 | AAA |
| Yellow on night (footer phone) | 11.63 | AAA |
| `white/70` on night | 9.58 | AAA |
| White on yellow | 1.67 | Fail. Never use. |
| Red text on yellow | 4.18 | Fail for small text. Never use. |

Rules: yellow carries ink text only; red fills carry white text; small red text uses `dia-red-text` on white or paper, never on yellow.

## 2. Typography

- Display: **Anton** 400 (`.display`), uppercase, line height 0.95, `font-synthesis: none`. Only for headings, prices and the sticker. Never for body, buttons or nav.
- Text: **Figtree** 400 to 800 (`font-sans`). Body 17px (`1.0625rem`), line height 1.55. Buttons and nav 15 to 16px bold. Nothing functional below 12px.
- Loaded through `next/font/google` in `RootDocument.tsx` (latin + latin-ext: ñ á é ¿ ¡ and ł ą ę ś ż ź ć ń).
- Headings wrap with `text-wrap: balance`; paragraphs, list items, quotes and FAQ summaries with `text-wrap: pretty` and a 52ch measure (about 75 characters of Figtree). Set globally under `.dia` and `footer`.

| Class | Size | Use |
|---|---|---|
| `.h1-dia` | 44 / 56 / 72 / 76px | Home hero H1. Max 76px, stays under ~30% of a 900px screen. |
| PageHero H1 | 40 / 52 / 64px | Inner page H1. |
| `.h2-dia` | 36 / 44 / 52px | Section headings. |
| `.h3-dia` | 24 / 28px | Every h3: card titles, step titles, FAQ questions, sub-heads. One size per level. |
| Price | 56 / 64px display | Price tags. The largest thing in a card. |
| Body | 17px | Copy. Lead lines 20 to 24px bold. |
| Small | 14px | Tags, breadcrumb, "View service →". |

No kickers or small labels over headings. One `<h1>` per page; levels h1 → h2 → h3 never skip.

## 3. Spacing, radius, shadow

- Grid: 8px. Card padding 24px (`p-6`), gaps 16px between cards, 32px between heading and content (`mt-8`).
- Section rhythm (`.dia-pad`): 64px mobile, 80px tablet, 96px desktop, top and bottom, on every section.
- Container: `.container-site` (max 1152px). Side gutters always come from the section (`.dia-pad` or `.dia-gutter`: 16 / 24 / 32px), so header, hero, sections and footer share one left and one right edge. Never put gutters on the container itself in the light theme.
- Two-column sections use a 12-column split (7 + 5): text left, real photo right.
- Radius: 18px on cards and photos (`rounded-card`), 999px on buttons, tags and the sticker.
- Outlines instead of shadows: 2px ink on price tags, step cards and the lead review (`.card-price`); 1px `ink/15` on regular cards (`.card-dia`). No shadows, no gradients, no glass.

## 4. Interaction states

| Element | Default | Hover | Focus-visible | Active |
|---|---|---|---|---|
| Primary: Call (`.pill-call`) | Ink fill, white text, 52px | `#2A2A2A` | 2px ink ring, 2px offset | Scale 0.98 |
| WhatsApp (`.pill-wa`) | Green fill, white text, 52px | `#106B34` | Same ring | Same |
| Secondary (`.pill-ghost`) | White, 2px ink outline, 52px | Yellow fill | Same ring | Same |
| Text link (`.link-dia`) | Ink, bold, 3px yellow underline | Underline turns ink | Ink outline | |
| Card link | Card outline | Lifts 2px, photo zooms 1.03 inside its frame | Ink ring | |

- One shape, one height (52px), one label size for every button. The same action always looks the same: Call is always ink, WhatsApp always green, every secondary action (directions, all services, more photos, reviews) is the outlined white pill.
- Hero: at most two buttons (Call + WhatsApp). Directions sits as a text link next to the address.
- Every button and standalone link is at least 44 × 44px. Inline links in a sentence are exempt.
- Focus: ink outline in the light theme (yellow on paper is only 1.3:1). Skip link turns ink with a yellow halo. `scroll-padding` keeps focused items clear of the sticky header and the mobile bar.
- Motion: the H1 rises 10px once on load (transform only, opacity stays 1) and only under `prefers-reduced-motion: no-preference`. Hover lifts and photo zooms as above. No scroll reveals: `Reveal` is a plain wrapper and nothing is hidden at rest.

## 5. Components

All in `src/components`. Pages are made only from these.

### Header (`Header.tsx`)
Opaque paper bar, sticky. Logo: yellow "LP" disc + "Los Paisas" in display + "Tires Shop" in 12px tracked caps (one line from 640px). Nav links 15px Figtree from 1280px, ES/EN/PL toggle, Call pill from 768px. Below 1280px a hamburger opens the full list with Call + WhatsApp.

### Hero (`HeroSplit.tsx`, inner pages `PageHero.tsx` with `tone="dia"`)
7 + 5 split. Left: H1 (copy unchanged, second line under the yellow marker), tagline, Call + WhatsApp, subtitle, open-today line with address and the Directions link, Google rating from `BUSINESS`. Right: the real storefront photo is the hero; the red sticker "Usadas desde $65" (`UsedPriceLine`, price from `USED_TIRE_PRICE_FROM`) sits inside the photo's bottom-left corner, upright, never past the frame or the screen. On a 390px phone H1 → tagline → Call → WhatsApp land above the fold.

### PriceStrip (`PriceStrip.tsx`)
Three price tags on white, flush to the container: real photo on top, tag (red Used / yellow New / outlined Alignment), display price, one line of copy, "View service →". Copy from `t.design.priceStrip` only.

### Services (`Services.tsx` + `ServiceCards.tsx layout="list"`)
"Tire services" heading, 3 × 2 grid of photo cards (one family: photo, h3, one line, link). Under the grid: "All services" secondary pill and the cheapest-tires link.

### Steps (`Steps.tsx`)
Yellow band, three outlined cards, each with a real photo, a red step number and an h3.

### Gallery (`GalleryStrip.tsx` + `PhotoStrip tone="dia"`)
Even 2 / 3-column grid of six 4:3 shop photos, no card chrome, then "More photos" pill. Frames in `GALLERY_STRIP` are not repeated elsewhere on home.

### Reviews (`Reviews.tsx`)
Rating and count from `BUSINESS` only. Featured layout: storefront photo (5 cols) beside the lead quote (7 cols), other quotes in a 3-column grid aligned to the top. Quotes only from `src/lib/reviews.ts`. No review schema.

### About, Key facts, FAQ (`HomeIntro.tsx`, `KeyFacts.tsx`, `Faq.tsx`)
Two columns on the container grid: text on the left at the 52ch measure, a real photo on the right (pole sign, office, patch repair). Key-fact cards all use `.card-price` with an `.h3-dia` title. FAQ uses `<details>` cards.

### CTA (`CtaBand.tsx`, `CtaButtons.tsx`)
`CtaBand` closes inner pages: yellow band, headline, phone, hours, address, Call + WhatsApp + Directions. `CtaButtons tone="dia"` is the one shared button row.

### MobileBar (`MobileBar.tsx`)
Fixed under 768px: Call + WhatsApp, same pills as everywhere, opaque paper, safe-area aware. `body` has 100px bottom padding so it never covers content.

## 6. Content rules

- NAP is exact everywhere it appears: `Los Paisas Tires Shop`, `1114 S Military Trl, West Palm Beach, FL 33415`, `(561) 429-4041`, open every day 8 AM – 7 PM. Phone, WhatsApp and Maps links always from `BUSINESS`.
- Prices: used from `$65` (`USED_TIRE_PRICE_FROM`), new Cosmo from $120 (R15–R18), free alignment with 4 new tires. No R19 prices. No InStock, AggregateRating or Review schema.
- Marketing copy comes from `docs-szkic/copy.md` 1:1. No new claims, numbers or guarantees.
- Photos only from `public/photos` through `src/lib/photos.ts` / `src/lib/gallery.ts`. No stock, no generated images.
- Meta, JSON-LD, hreflang and `content/blog` are not touched by design work.

## 7. Checklist for a new page

1. One H1, headings in order, every h3 is `.h3-dia`.
2. Starts with `PageHero tone="dia"` (or `HeroSplit` on home), ends with `CtaBand`.
3. Sections use `.dia-pad` + `.container-site`; text blocks stay at the 52ch measure.
4. Buttons only `.pill-call`, `.pill-wa`, `.pill-ghost`. No size overrides.
5. A real photo in every section that has cards, quotes or FAQ.
6. No horizontal scroll at 360, 390, 768, 1024, 1440px; nothing hidden at rest; contrast per the table above.
