# Los Paisas Tires Shop: design system (wygładzenie 2026-12-10)

Source of truth for how the site looks. Tokens live in `tailwind.config.ts` and `src/app/globals.css`; components in `src/components`. Change a value there first, then update this file.

Principles: the look comes from the shop sign (black, yellow, red). Photos are real. Type is big and plain. Less text above the fold. One clear action: call or get directions.

## 1. Color — ZABLOKOWANE (nienaruszalne; identyczne jak produkcja 16a5a0b)

Wartości w `tailwind.config.ts` (`brand.*`, `dia.night/card/yellow/ink`) i `:root` w `globals.css` są aliasami tych samych hexów: bg `#0D0D0D`, surface `#141414`, gold `#F4C20D`, red `#E01E1E`, red-text `#FF5A5A`. `dia.ink` = `#0D0D0D` (tekst na żółtym). Brak zielonego (WhatsApp = pill z białym obrysem). Czerwień zostaje tam, gdzie była (tag "Used", kropka open-now, podkreślenie ceny).

| Token | Value | Tailwind | Use |
|---|---|---|---|
| Base | `#0D0D0D` | `bg-brand-bg` | Page background. Always. |
| Surface | `#141414` | `bg-[#141414]` | Cards, bands. |
| Yellow | `#F4C20D` | `brand-gold` | Primary action, accents, headline highlight. |
| Red | `#E01E1E` | `brand-red` | "Used" tag, alerts, open-now dot, rules. Fills and large text only. |
| Red (text) | `#FF5A5A` | `brand-red-text` | Red text below 24px on black. A lighter tint of the brand red. |
| White | `#FFFFFF` | `text-white` | Headings and body text on black. Small accents only. Never a page or section background. |

White body text is `white/80` or `white/70`; secondary text never goes below `white/60`.

### Contrast (WCAG 2.1, computed from the hex values)

AA needs 4.5:1 for normal text, 3:1 for large text (24px, or 18.66px bold) and UI components.

| Foreground on background | Ratio | Verdict |
|---|---|---|
| Yellow on base `#0D0D0D` | 11.63 | AA and AAA |
| White on base | 19.44 | AA and AAA |
| `white/80` (#CFCFCF) on base | 12.48 | AA and AAA |
| `white/60` (#9E9E9E) on base | 7.25 | AA and AAA |
| `white/50` (#868686) on base | 5.34 | AA, minimum allowed for secondary text |
| Base on yellow (button text) | 11.63 | AA and AAA |
| Yellow on surface `#141414` | 11.03 | AA and AAA |
| White on red (Used tag) | 4.80 | AA |
| Red `#E01E1E` on base | 4.05 | Large text and UI only. Fails for small text. |
| Red `#E01E1E` on surface | 3.84 | Large text and UI only |
| Red text `#FF5A5A` on base | 6.35 | AA |
| White on yellow | 1.67 | Fail. Never use. |
| Yellow on red | 2.87 | Fail. Never use. |

Rules that follow: small red text uses `brand-red-text`; red as a fill carries white text; yellow fills carry black text; never put white text on yellow.

## 2. Typography (zmienione)

- Nagłówki: **Anton** 400, uppercase (`.display`, `.headline`, `.h1-dia/.h2-dia/.h3-dia`). Tekst: **Figtree** 400-800, 17px, lh 1.55, miara 52ch.
- Jeden H1 na stronie, poziomy bez skoków. Bez kickerów jako jedynych nośników sensu.

## 3. Spacing, radius (zmienione)

- Rytm sekcji `.dia-pad` 64/80/96px, kontener 1152px, siatka 8px, karty `rounded-card` 18px, przyciski pill 52px (`.pill-call`, `.pill-ghost`, `.pill-wa` = obrys biały). Legacy `.btn-*`, `.card-dark`, `.cut-*` mapowane na ten sam język (bez clip-path).
- Układ wzorowany na szkic-1 "Taller de Día": hero split (H1 z żółtym markerem + zdjęcie ze stickerem), karty usług ze zdjęciem, hairline między sekcjami. Treści i sekcje z produkcji bez zmian (bez PriceStrip/Steps ze szkicu — nowe teksty).

## 4. Interaction states

| Element | Default | Hover | Focus-visible | Active / disabled |
|---|---|---|---|---|
| Primary button (`.btn-gold`, hero Call) | Yellow fill, black text | Fill goes white, text black | 2px yellow ring, 2px offset | Brightness 95% |
| Secondary button (`.btn-outline`) | 1px `white/20` border, white text | Yellow fill, black text | Same ring | Same |
| Quiet button (`.btn-quiet`) | Border `white/15`, `white/70` text | `white/4` fill, white text | Same ring | Same |
| Text link | Yellow, underline on hover, 4px offset | Underline | Same ring | |
| Card link | 1px `white/15` border | Border yellow at 60%, image scale 105% | Same ring | |

- Every button and standalone link is at least 44 x 44px (`min-h-[44px]`, `min-w-[44px]`). Inline links inside a sentence are exempt.
- A global `:focus-visible` rule gives a 2px yellow outline to anything without its own ring. Never remove outlines.
- Motion: fade-up on load (0.7s), photo zoom on hero (2.2s), reveal on scroll (0.7s). All are off under `prefers-reduced-motion: reduce` (global rule in `globals.css`). Nothing animates layout.

## 5. Components

All in `src/components`. Pages are made only from these. If a page needs a new block, add it here first.

### Hero (`Hero.tsx`, inner pages: `PageHero.tsx`)
Full-bleed shop photo, dark gradient. Order: Google rating pill, H1, "Used Tires from $[CENA]" line, Call + Directions, open-today line. No founding year. The price comes from `USED_TIRE_PRICE_FROM` in `src/lib/constants.ts` and shows `$[CENA]` (EN) or `$[PRECIO]` (ES) until set. Inner pages use `PageHero`: breadcrumb, label, H1, intro, optional CTAs on a dimmed photo.

### InfoStrip (`InfoStrip.tsx`)
Yellow band under the hero: walk-ins welcome, Spanish, English, open 7 days. Black text on yellow. Two columns on mobile, one row from `md`.

### ServiceCards (`ServiceCards.tsx`)
New and Used as two large photo cards (New: yellow tag; Used: red tag with white text), then five service cards with a photo and a yellow top rule. Real photos only. Never a worn tire for Used. Layouts: `default`, `list`, `bento`, `index`.

### Reviews (`Reviews.tsx`)
Quotes from `src/lib/reviews.ts` only (6 EN on EN pages, 6 ES on ES pages). Stars in yellow, "Google review" in `brand-red-text`. No review schema. Layouts: `grid`, `featured`, `scroll`, `columns`.

### CTA (`CtaBand.tsx`, `CtaButtons.tsx`)
`CtaBand` closes every inner page: headline, phone, hours, address, Call + Directions + WhatsApp. `CtaButtons` is the shared button row (Call yellow fill, Directions outline, WhatsApp quiet).

### MobileBar (`MobileBar.tsx`)
Fixed to the bottom under 768px: Call (yellow), Directions, WhatsApp. 56px tall, respects the iOS safe area. `body` gets bottom padding so it never covers content.

## 6. Content rules

- NAP is exact: `1114 S Military Trl, West Palm Beach, FL 33415`, `(561) 429-4041`.
- No founding year anywhere. Prices only as the `$[CENA]` placeholder until the owner supplies one.
- Meta, JSON-LD and `reviews.ts` are not touched by design work.
- Preview routes `/preview/a|b|c` are EN only, `noindex`, and not in the sitemap. They are for choosing a direction and can be deleted.

## 7. Checklist for a new page

1. One H1, headings in order.
2. Starts with `PageHero` (or `Hero` on home), ends with `CtaBand`, inside `BlogShell`.
3. Phone CTA visible without scrolling on desktop (header) and mobile (MobileBar).
4. Real photo with descriptive `alt`, or `alt=""` if purely decorative.
5. No horizontal scroll at 360, 390, 768, 1024, 1440px.
6. Small text passes the contrast table above.
