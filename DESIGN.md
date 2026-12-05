# Los Paisas Tires Shop: design system ("Taller de Día")

Source of truth for how the site looks. Tokens live in `tailwind.config.ts` (`dia.*` colors, `rounded-card`) and `src/app/globals.css` (the "Taller de Día" component layer); components in `src/components`. Change a value there first, then update this file.

Principles: black and yellow like the shop sign (owner feedback v2: "black, yellow and black. Like the business."). A deep near-black canvas everywhere, cards one step lighter, and the brand yellow carrying every main action and every price, always with ink text on it. Huge flat uppercase type for headings and prices, a plain neutral face for everything else. Real shop photos lead the hero and every card. Color only where it means something: Call, prices, the sticker, the WhatsApp action. Content is always visible: no scroll reveals, no carousels, no effects. Dark is the only theme of the sketch: no paper, cream or white section bands, no red.

Style reference: `docs-szkic/DESIGN-ref-binance.md` for principles only (dark canvas by default, yellow on CTAs and value moments, dark text on yellow, cards slightly lighter than the ground, hairlines on dark). None of its colors, logo, fonts or trading green/red.

## 1. Color

| Token | Value | Tailwind | Use |
|---|---|---|---|
| Night | `#0D0D0D` | `bg-dia-night` | Page ground: header, hero, every section except the two yellow bands, mobile bar, footer. |
| Card | `#141414` | `bg-dia-card` | Cards, price tags, FAQ items, step cards, map frame. |
| Yellow | `#F4C20D` | `dia-yellow` | Call button, prices, price sticker, tags, marker block, star pill, card-price outline, the Steps band and the CTA band, focus ring, link underline. Text on it is always ink. |
| Ink | `#111111` | `dia-ink` | Text on yellow only (and the Call pill inside a yellow band). Never text on black. |
| White | `#FFFFFF` | `text-white` | Headings and strong text on black. |
| White 80 | `rgba(255,255,255,.80)` | `text-white/80` | Body and secondary text on black. Secondary never below `white/70`. |
| Hairline | `rgba(255,255,255,.15)` | `border-white/15` | Card borders, dividers; `white/10` for section seams (`.dia-section`). |
| WhatsApp | `#157F3F` | `dia-wa` | WhatsApp button (white text) and the open-now dot. The only green. |

No red anywhere in the sketch: sticker, Used tag and used price are yellow with ink text. `brand.*` tokens stay only for pages outside the sketch (blog, catalog, places).

Home rhythm: header night (2px yellow bottom rule), hero night, prices, services night, steps **yellow**, gallery, reviews, about, key facts, FAQ, location night, footer night (4px yellow top rule). Black sections are separated by a `white/10` hairline (`.dia-section`), not by alternating grounds. Inner pages: PageHero night, content sections night, CtaBand **yellow**.

### Contrast (WCAG 2.1, computed from the hex values; alpha colors blended on their ground)

| Foreground on background | Ratio | Verdict |
|---|---|---|
| White on night | 19.44 | AAA (headings) |
| White on card | 18.42 | AAA |
| `white/80` on night | 12.48 | AAA (body) |
| `white/80` on card | 11.94 | AAA |
| `white/70` on night | 9.58 | AAA (floor for secondary text) |
| Ink on yellow (Call, sticker, tags, bands) | 11.30 | AAA |
| Yellow on night (prices, links hover, focus ring) | 11.63 | AAA |
| Yellow on card (prices in tags) | 11.03 | AAA |
| Yellow on ink (Call inside a yellow band) | 11.30 | AAA |
| Ink on Call hover `#FFD43A` | 13.25 | AAA |
| White on WhatsApp green | 5.07 | AA (`#1FA855` 3.09 and `#168A44` 4.42 fail) |
| WhatsApp green on night (open dot, non-text) | 3.83 | Passes 3:1 |
| White on yellow | 1.67 | Fail. Never use. |
| Card vs night | 1.05 | Not a boundary on its own: every card also has a hairline or yellow outline. |
| `white/15` hairline on night | 1.49 | Decorative only; controls never depend on it (labels/icons carry 11:1+). |

Rules: yellow carries ink text only; white text only on black or WhatsApp green; never white on yellow, never ink on black.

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
- Outlines instead of shadows: 2px yellow on price tags, key facts, location card and the lead review (`.card-price`, card ground `#141414`); 2px ink on step cards inside the yellow band; 1px `white/15` on regular cards (`.card-dia`). No shadows, no gradients, no glass.

## 4. Interaction states

| Element | Default | Hover | Focus-visible | Active |
|---|---|---|---|---|
| Primary: Call (`.pill-call`) | Yellow fill, ink text, 52px | `#FFD43A` | 2px yellow ring, 2px night offset | Scale 0.98 |
| Call inside a yellow band (`.on-yellow .pill-call`) | Ink fill, yellow text | `#2A2A2A` | 2px ink ring, yellow offset | Same |
| WhatsApp (`.pill-wa`) | Green fill, white text, 52px | `#106B34` | Same ring | Same |
| Secondary (`.pill-ghost`) | Transparent, 2px yellow outline, white text, 52px | Yellow fill, ink text | Same ring | Same |
| Secondary in a yellow band | 2px ink outline, ink text | Ink fill, yellow text | Ink ring | Same |
| Text link (`.link-dia`) | White, bold, 3px yellow underline | Text turns yellow | Yellow outline | |
| Card link | Card outline | Lifts 2px, outline turns yellow, photo zooms 1.03 inside its frame | Yellow ring | |

- One shape, one height (52px), one label size for every button. The same action always looks the same: Call is always yellow (ink only where the ground itself is yellow), WhatsApp always green, every secondary action (directions, all services, more photos, reviews) is the yellow-outlined pill.
- Hero: at most two buttons (Call + WhatsApp). Directions sits as a text link next to the address.
- Every button and standalone link is at least 44 × 44px. Inline links in a sentence are exempt.
- Focus: yellow outline on black (11.63:1), ink outline inside `.on-yellow` bands (11.30:1). Skip link is a yellow block with ink text and an ink halo. `scroll-padding` keeps focused items clear of the sticky header and the mobile bar.
- Motion: the H1 rises 10px once on load (transform only, opacity stays 1) and only under `prefers-reduced-motion: no-preference`. Hover lifts and photo zooms as above. No scroll reveals: `Reveal` is a plain wrapper and nothing is hidden at rest.

## 5. Components

All in `src/components`. Pages are made only from these.

### Header (`Header.tsx`)
Opaque night bar with a 2px yellow bottom rule, sticky. Logo: yellow "LP" disc + "Los Paisas" in display + "Tires Shop" in 12px tracked caps (one line from 640px). Nav links 15px Figtree from 1280px, ES/EN/PL toggle, Call pill from 768px. ES/EN/PL toggle: active language yellow with ink. Below 1280px a hamburger opens the full list with Call + WhatsApp.

### Hero (`HeroSplit.tsx`, inner pages `PageHero.tsx` with `tone="dia"`)
7 + 5 split. Left: H1 (copy unchanged, second line on a full-height yellow marker block with ink text), tagline, Call + WhatsApp, subtitle, open-today line with address and the Directions link, Google rating from `BUSINESS`. Right: the real storefront photo is the hero; the yellow sticker "Usadas desde $65" (ink text, 4px ink ring) (`UsedPriceLine`, price from `USED_TIRE_PRICE_FROM`) sits inside the photo's bottom-left corner, upright, never past the frame or the screen. On a 390px phone H1 → tagline → Call → WhatsApp land above the fold.

### PriceStrip (`PriceStrip.tsx`)
Three price tags (`.card-price`) on night, flush to the container: real photo on top over a 2px yellow rule, tag (yellow Used / yellow New / yellow-outlined Alignment), yellow display price (Alignment price on the marker block), one line of `white/80` copy, yellow "View service →". Copy from `t.design.priceStrip` only.

### Services (`Services.tsx` + `ServiceCards.tsx layout="list"`)
"Tire services" heading, 3 × 2 grid of `#141414` photo cards (one family: photo, yellow Used/New tag, white h3, one line, yellow link). Under the grid: "All services" secondary pill and the cheapest-tires link.

### Steps (`Steps.tsx`)
Yellow band (`.on-yellow`, ink heading), three `#141414` cards with a 2px ink outline, each with a real photo, a yellow step number and a white h3.

### Gallery (`GalleryStrip.tsx` + `PhotoStrip tone="dia"`)
Even 2 / 3-column grid of six 4:3 shop photos, no card chrome, then "More photos" pill. Frames in `GALLERY_STRIP` are not repeated elsewhere on home.

### Reviews (`Reviews.tsx`)
Rating and count from `BUSINESS` only. Featured layout: storefront photo (5 cols) beside the lead quote (7 cols), other quotes in a 3-column grid aligned to the top. Quotes only from `src/lib/reviews.ts`. No review schema.

### About, Key facts, FAQ (`HomeIntro.tsx`, `KeyFacts.tsx`, `Faq.tsx`)
Two columns on the container grid: text on the left at the 52ch measure, a real photo on the right (pole sign, office, patch repair). Key-fact cards all use `.card-price` with an `.h3-dia` title. FAQ uses `<details>` cards on `#141414`; an open item gets a 2px yellow outline.

### CTA (`CtaBand.tsx`, `CtaButtons.tsx`)
`CtaBand` closes inner pages: yellow band (`.on-yellow`), ink headline, phone, hours, address, Call + WhatsApp + Directions. `CtaButtons tone="dia"` is the one shared button row.

### MobileBar (`MobileBar.tsx`)
Fixed under 768px: Call + WhatsApp, same pills as everywhere, opaque night with a `white/15` top hairline, safe-area aware. `body` has 100px bottom padding so it never covers content.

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
6. Sections use `.dia-section` (night + hairline) or `.on-yellow`; never paper, cream, white or red grounds.
7. No horizontal scroll at 360, 390, 768, 1024, 1440px; nothing hidden at rest; contrast per the table above.
