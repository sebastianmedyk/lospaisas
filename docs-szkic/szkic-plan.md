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
