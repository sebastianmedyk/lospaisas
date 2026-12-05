# Audyt Taste v2 (czarno-żółty) — 2026-12-05

Komenda: `consistency.mjs http://localhost:3931/ --page service --quick --no-address --widths 1440,390 --category "llantas usadas y nuevas" --primary "Llamar ahora"` (build lokalny, port 3931).
Pomijane świadomie: reguły NAP/telefon, baner cookies z GTM (`#lp-cc` — wywołuje nav-covers, collide, empty-visual na 390, część button-styles „Reject/Accept all”, tap-size 40px), „sekcja = 1 ekran” traktowane jako wskazówka.

| Przebieg | 1440×900 | 390×844 | Razem |
|---|---|---|---|
| Przed poprawkami | 39 FAIL / 28 WARN | 13 FAIL / 21 WARN | 52 FAIL / 52 WARN |
| Po poprawkach | 40 FAIL / 27 WARN | 10 FAIL / 22 WARN | 50 FAIL / 51 WARN |

## Poprawione
- **heading-scale (390)**: ocena „4.4” 56px > H1 44px → 36px na mobile (rozmiar h2), 56px od md.
- **cut-text (H1)**: żółty marker inline przy line-height 0.95 zawijał się i zasłaniał dół linii „Y NUEVAS” / „EN WEST”. Teraz w H1 jeden żółty blok (`inline-block`, lh 1.1, padding 0.2em) — glify mieszczą się w pudełku (pomiar Range = box). PASS.
- **H1** desktop 76 → 68px (brand ≤76), żeby po naprawie markera nie przerosnąć pierwszego ekranu (Impeccable oversized-h1).
- **focus-visible**: ring fokusu dostawał `transition` (box-shadow fade-in) → `:focus-visible { transition: none }`, ring jest od razu.
- **button-styles**: przycisk „Menú” z białym obrysem 25% → żółty obrys 2px jak `pill-ghost` (jeden styl drugorzędny).

## Pozostałe FAIL (po poprawkach, liczba wystąpień)
| Reguła | # | Dlaczego zostaje |
|---|---|---|
| container-edges | 9 | header/hero/stopka full-bleed + JSON-LD + #lp-cc; zmiana = przebudowa layoutu |
| section-height / one-section / section-tile / hero-screen / hero-fill | 6/3/2/2/1 | reguła „sekcja = 1 ekran” — wskazówka, nie przebudowujemy |
| button-styles | 6 | Call żółty + WhatsApp zielony + ghost to świadome 3 role z brand.md; reszta to przyciski banera cookies |
| split-pair / row-lines | 4/2 | siatka hero/about/stopki i masonry opinii — layout |
| no-visual / card-visual | 4/2 | sekcje FAQ/key-facts i About tekstowe — wymagałyby nowych grafik |
| focus-visible | 4 | ring jest widoczny na cropach (żółta podwójna obwódka); checker myli się przy banerze cookies w kadrze |
| nav | 2 | logotyp „Los Paisas / Tires Shop” celowo w dwóch liniach |
| empty-visual / collide / nav-covers | 2/1/1 | zasłonięte przez baner cookies GTM (ignorowane) |
| map-link | 1 | fałszywy alarm przez `--no-address` (adres ma ulicę) |
| copy-headings | 1 | nazwy usług („BALANCEO”) — copy bez zmian |
| off-grid | 1 | wcięcie listy `list-disc` |

Cropy i report.json: `/tmp/taste-skill-consistency/localhost-3931` (tymczasowe).
