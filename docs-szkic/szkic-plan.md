# Szkic 1 "Taller de Día" — plan wdrożenia

## Fonty (next/font/google, latin + latin-ext)
- Display: **Anton** 400 (wąski, ciężki, uppercase). `font-synthesis: none`, żeby nie było sztucznego bolda.
- Tekst: **Figtree** 400/500/600/700/800. Body 17–18px, line-height 1.55.
- Zmienne `--font-display` / `--font-body` zostają, więc reszta serwisu dostaje nowe fonty bez zmian w kodzie.

## Paleta (tailwind `dia.*` + zmienne CSS)
paper #F6F1E6 · card #FFFFFF · ink #111111 · ink-2 #4A4A4A · yellow #F4C20D (tekst na nim zawsze ink)
red #E01E1E (naklejka, biały tekst) · red-text #B3120F · night #0D0D0D (stopka) · wa #157F3F (biały 5.07:1; #1FA855 = 3.09:1 i #168A44 = 4.42:1 nie przechodzą 4.5:1)

## Kształty
- Karty: radius 18px, obrys 2px ink na kartach cenowych, pozostałe 1px ink/15. Cienie minimalne.
- Przyciski pill (999px), min-h 52–56px: `.pill-call` (czarny), `.pill-wa` (zielony), `.pill-ghost` (biały + 2px ink).
- Naklejka cenowa `.sticker` (czerwone koło/rotacja -6°), marker `.marker` (żółte podkreślenie tła).
- Bez kickerów (SectionHeading przestaje renderować label), bez gradientów, bez cut-corners w nowych sekcjach.

## Zakres motywu
Jasny motyw jest "samowystarczalny": każda przerobiona sekcja ustawia własne tło (paper/white/night),
więc strony spoza szkicu (blog, katalog, galeria) dalej działają na ciemnym body. Home i LocalPageView
dostają `<main class="bg-dia-paper text-dia-ink">`.

## Home (HomePage, ES/EN/PL)
1. Header jasny (paper, ink, pill "Llamar"; mobile: logo + ES/EN/PL + hamburger)
2. HeroSplit: H1 bez zmian, tagline + subtitle (copy.md), naklejka "desde $65" (USED_TIRE_PRICE_FROM),
   Llamar + WhatsApp + Cómo llegar, "Abierto hoy · 8 AM – 7 PM · adres", RatingBadge (BUSINESS), zdjęcie
3. PriceStrip (nowy, t.design.priceStrip) — 3 cenówki
4. Services (ServiceCards layout "list" → siatka kart ze zdjęciem)
5. Steps (nowy, t.design.steps) — 3 kroki
6. GalleryStrip (nowy, GALLERY_ITEMS, 6 kadrów + link do galerii)
7. Reviews · 8. KeyFacts + HomeIntro + Faq · 9. Location · 10. Footer ciemny
Usunięte z home: InfoStrip (dubluje steps/subtitle), Channels i Contact (kanały są w hero, stopce, MobileBar).

## Usługa (LocalPageView, wszystkie usługi; Llantas usadas = wzorzec)
PageHero jasny 2-kolumnowy: breadcrumb, H1 usługi, intro, naklejka "$65" tylko na llantas usadas, CTA,
zdjęcie (used-tires: kadr z galerii "used-tires-stacked"). Sekcje treści na białych kartach, bullets jako
lista z żółtym markerem, FAQ jako <details>-podobne karty (h3 zostaje), Reviews, linki pokrewne jako pill-karty,
CtaBand żółty z Llamar + WhatsApp. Schema/JSON-LD bez zmian.

## Mobile (390px)
CTA Llamar + WhatsApp nad foldem (hero: H1 → naklejka → CTA → zdjęcie). MobileBar: Llamar + WhatsApp
(+ Cómo llegar), body padding-bottom zostaje. Tap targety ≥44px, `overflow-x: hidden`, żadnych stałych szerokości >390px.

## Polerowanie
- Treść widoczna od razu: `Reveal` to zwykły wrapper (bez scroll-reveal); `fade-up` tylko na H1, sam transform, bez opacity, pod `prefers-reduced-motion: no-preference`.
- Typografia: H1 home max 76px (`.h1-dia`), jedna skala h3 (`.h3-dia`, 24/28px) dla wszystkich kart, kroków, FAQ i KeyFacts; `balance` na nagłówkach, `pretty` + miara 52ch (~75 znaków) na tekście; "Tires Shop" w logo 12px.
- Przyciski: jeden rozmiar 52px dla `.pill-call` / `.pill-wa` / `.pill-ghost`, bez nadpisań; w hero tylko Llamar + WhatsApp, "Cómo llegar" jako link przy adresie.
- Naklejka "desde $65" bez obrotu, wewnątrz kadru zdjęcia (hero i PageHero) — nie wystaje poza panel/ekran.
- Jeden kontener: gutters na sekcji (`.dia-pad` / `.dia-gutter`), także header, hero, stopka; KeyFacts, FAQ, about i podstrony usług wyrównane do lewej krawędzi kontenera. Rytm sekcji 64/80/96px.
- Prawdziwe zdjęcia (photos.ts / gallery.ts, bez powtórzeń na home): cenówki, kroki, opinie (fasada), about (szyld), KeyFacts (biuro), FAQ (łatka). Galeria = równa siatka 2/3 kolumny bez ramek kart.
- Usługi: nagłówek "Servicios de llantas / Tire services / Usługi przy oponach", akcje pod siatką; baner "najtańsze" zamieniony na link w tekście.
- Opinie: zdjęcie + wyróżniona opinia, reszta w siatce wyrównanej do góry (bez pustych pól).
- Focus ink zamiast żółtego (1.3:1 na papierze), skip link ciemny, `scroll-padding` pod sticky header i MobileBar; MobileBar i header nieprzezroczyste.
- DESIGN.md opisuje teraz system Taller de Día. Wynik: tsc + build OK, `impeccable detect` 0 anty-wzorców na / i /servicios/llantas-usadas (przed: 12).

## v2 czarno-żółty (przed implementacją)
Feedback Hernana: kolory jak biznes — czarny, żółty, czarny. Zachować layout, karty cen, zdjęcia, copy i wygrane polerowania v1 (brak reveal, H1 ≤76px, linie <80, jeden styl CTA, naklejka w kadrze, zdjęcia w sekcjach). Paleta i tokeny `dia.*` przechodzą na `#0D0D0D` / `#141414` / `#F4C20D` / biały tekst. Czerwień i papier wychodzą. Referencja: DESIGN-ref-binance.md (zasady, nie kolory Binance). Szczegóły po wdrożeniu dopisać tutaj.

## v2 implementacja
- Tokeny `dia.*`: night #0D0D0D · card #141414 · yellow #F4C20D · ink #111111 (tylko na żółtym) · wa #157F3F. Usunięte: paper, red, red-text, ink-2, białe karty.
- globals.css: `.dia` = night + biały tekst; `.dia-section` (night + hairline white/10 zamiast naprzemiennych teł); `.on-yellow` (Steps, CtaBand) z wariantem pigułek: Llamar ink/żółty tekst, ghost z obrysem ink.
- Pigułki: Llamar żółty/ink (hover #FFD43A), WhatsApp zielony/biały, ghost przezroczysty z 2px żółtym obrysem (hover żółty/ink). Rozmiar 52px bez zmian.
- `.marker` = pełny żółty blok z tekstem ink (półmarker zostawiłby górę liter czarną na czarnym). `.sticker` i tagi Usadas/Nuevas żółte z ink, naklejka z 4px pierścieniem ink.
- Karty `.card-price` 2px żółty obrys na #141414, `.card-dia` 1px white/15; ceny żółte; numery kroków i „Reseña de Google” żółte. Focus: żółty na czarnym, ink w pasach żółtych; skip link żółty.
- Header night + 2px żółta linia, LanguageToggle aktywny żółty/ink, MobileBar night; themeColor light → #0D0D0D.
- Zmienione komponenty: HeroSplit, PageHero, PriceStrip, Services, ServiceCards, Steps, Reviews, HomeIntro, KeyFacts, Faq, Location, GalleryStrip, LocalPageView, CtaBand, CtaButtons, RatingBadge, LanguageToggle, MobileBar, SectionHeading, UsedPriceLine, Header, RootDocument. Copy/i18n bez zmian.
- Kontrast: biały/night 19.44, white/80 12.48, ink/żółty 11.30, żółty/night 11.63, biały/WA 5.07. Granice kart opierają się na obrysach (card vs night 1.05).
- Poza zakresem: favicon `src/app/icon.svg` (czerwona kropka, produkcyjny asset) i `brand.*` dla stron spoza szkicu.
- Wynik: `tsc --noEmit` + `next build` OK.

## v2 polerowanie (2026-12-05, Taste + Impeccable na buildzie :3931)
- Taste (quick, 1440+390): 52 FAIL/52 WARN → 50/51; Impeccable `/` i `/servicios/llantas-usadas`: 0 anty-wzorców na końcu.
- H1: żółty marker inline przy lh 0.95 zasłaniał dół „Y NUEVAS” → w H1 jeden żółty blok (inline-block, lh 1.1, padding 0.2em); cut-text PASS.
- H1 desktop 76 → 68px (lg 64px), bo poprawiony marker podniósł H1 i Impeccable zgłosił oversized-h1; mieści się w limicie ≤76px.
- Ocena „4.4” w opiniach: 56px → 36px na mobile (była większa od H1, heading-scale FAIL), 56px od md.
- Fokus: `:focus-visible { transition: none }` — ring pojawia się od razu (wcześniej fade-in box-shadow).
- Przycisk „Menú”: obrys biały 25% → żółty 2px, jeden styl drugorzędny jak pill-ghost.
- Bez zmian: reguły „sekcja = 1 ekran”, container-edges, no-visual/card-visual, copy nagłówków — wymagają przebudowy layoutu/copy lub nowych grafik.
- Do zrobienia osobno: `/contacto` ma etykiety 10,4px (poniżej brandu ≥12px) i eyebrow nad H1; baner cookies GTM generuje fałszywe FAIL-e.
