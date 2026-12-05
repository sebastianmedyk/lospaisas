# brand.md — kierunek "Taller de Día" v2 (czarno-żółty, jak biznes)

Idea: te same elementy co v1 (duża typografia, cenówki, prawdziwe zdjęcia, CTA nad foldem), ale kolory jak szyld Los Paisas: czarne tło, żółty akcent, czarny tekst na żółtym. Żadnego papieru, kremu ani białych pasów sekcji. Właściciel (Hernan): „the colors should be black, yellow and black. Like the business.”

## Ton
Prosty, ciepły, konkretny, po ludzku (hiszpański "tú" jak dotąd). Krótko. Zero żargonu, zero korporacyjnych sloganów.

## Paleta (dokładne hexy z żywej strony / logo / poprzedniego DESIGN.md marki)
- Tło strony i header / hero / większość sekcji: `#0D0D0D` (`dia-night` / dawny `brand-bg`)
- Powierzchnia kart: `#141414` (jak dawny surface na live)
- Żółty marka: `#F4C20D` (akcent, CTA główne, marker pod słowem, pasek kroków, pasek CTA, gwiazdki, obrysy cenówek). Tekst na żółtym ZAWSZE `#111111`. Nigdy biały na żółtym (kontrast 1.67 — fail).
- Tusz na żółtym / w przycisku głównym: `#111111`
- Tekst na czarnym: `#FFFFFF` (nagłówki), `rgba(255,255,255,0.80)` ciało (≥7:1). Drugorzędny nie jaśniejszy niż `rgba(255,255,255,0.70)` (AAA).
- Hairline na czarnym: `rgba(255,255,255,0.15)`
- WhatsApp: `#157F3F` z białym tekstem (5,07:1) — jedyne użycie zieleni, zostaje.
- Czerwień `#E01E1E` WYPADA z interfejsu szkicu (naklejka i tagi "Usadas" idą w czarno-żółty). Nie używaj czerwieni do cen, naklejek ani tagów.

## Naklejka i tagi
- Naklejka „Usadas desde $65”: żółte koło, czarny tekst, ewentualnie czarny pierścień 4px. Siedzi w rogu zdjęcia, nie wystaje poza kadr, bez obrotu.
- Tag „USADAS” / „NUEVAS COSMO”: żółte tło, czarny tekst (albo czarny tag z żółtym tekstem — jeden styl, konsekwentnie).

## Typografia (bez zmian względem v1 po polerowaniu)
- Display: **Anton** 400, uppercase (już w RootDocument).
- Tekst: **Figtree** 400–800, latin + latin-ext.
- H1 max 76px, jeden rozmiar h3, text-wrap: balance na nagłówkach, pretty na tekście, miara ok. 52ch / <80 znaków. Nic funkcjonalnego poniżej 12px.

## Kształty
Bez zmian: radius 18px na kartach, przyciski pill 999px, obrys 2px na kartach cenowych, cienie minimalne / brak. Bez gradientów-ozdobników, glass, kickerów, scroll-reveal.

## Przyciski (jeden styl każdego typu)
- Główny „Llamar”: żółty pill `#F4C20D`, czarny tekst `#111111` (jak na żywej stronie).
- WhatsApp: zielony pill `#157F3F`, biały tekst.
- Drugorzędny: przezroczysty / czarny pill z obrysem 2px żółtym lub białym 15%, tekst biały lub żółty (jeden wariant, kontrast AA). Hover: wypełnienie żółte, tekst czarny.

## Referencja stylu
`docs-szkic/DESIGN-ref-binance.md` (awesome-design-md, VoltAgent, MIT) — bierz: głębokie prawie-czarne płótno, żółty niesie każde główne CTA i moment wartości (ceny), ciemny motyw jako domyślny, czarny tekst na żółtym, powierzchnie kart nieco jaśniejsze od tła, hairline na ciemnym. NIE bierz: kolorów Binance (`#FCD535` itd.), logo, typografii BinanceNova, motywów trading green/red, jasnego trybu transakcyjnego.

Nike (v1) odpada: był wzorcem dla jasnego chrome. Renault ma żółto-czarne, ale za dużo białego płótna — Hernan chce czarne tła.

## Zdjęcia
Bez zmian: tylko public/photos przez photos.ts / gallery.ts.
