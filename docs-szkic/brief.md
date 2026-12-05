# Brief: szkic redesignu lospaisastires.com (Los Paisas Tires Shop)

## Cel
Szkic wizualny (concept) do pokazania właścicielowi. NIE produkcja, nie deploy na redesign/main. Zachowujemy stack (Next.js 15 + Tailwind + OpenNext), routing, i18n (ES główny na /, EN pod /en, PL pod /pl) i treść SEO. Zmieniamy warstwę wyglądu.

## Feedback właściciela (Hernan, WhatsApp, v2)
„It's ok but the colors should be black, yellow and black. Like the business.”
Zachowujemy układ, strukturę, karty cen, zdjęcia, teksty i wygrane z polerowania v1. Zmieniamy paletę na kolory marki: czarne tła, żółty akcent ze szyldu/logo.

## Odbiorca i akcja
Latynoscy kierowcy w West Palm Beach (hiszpański pierwszy), szukają taniej opony, najczęściej z telefonu. Główna akcja: zadzwonić albo napisać na WhatsApp. Druga: dojechać (Maps). Pierwszy ekran na telefonie ma w 3 sekundy pokazać: llantera, usadas od $65 z montażem i balansem, otwarte dziś, [Llamar] [WhatsApp].

## Twarde fakty (1:1, nie zmieniać)
- NAP: Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415, (561) 429-4041, otwarte codziennie 8:00–19:00 (pn–nd, także niedziela).
- Używane od $65 z montażem i wyważaniem w cenie. Nowe Cosmo od $120 (katalog R15–R18). Darmowa alineacja przy zakupie 4 nowych opon.
- Ocena Google i liczba opinii TYLKO z src/data/reviews.json przez BUSINESS (src/lib/constants.ts). Nigdy nie wpisuj liczb na sztywno.
- Zdjęcia: tylko prawdziwe z public/photos (galeria /galeria). Zero stocków, zero generowanych.
- Telefon, WhatsApp (BUSINESS.whatsapp), Maps (BUSINESS.mapsDirectionsUrl) zawsze z BUSINESS.

## ZAKAZANE
InStock w schema, ceny R19, nazwy konkurencji, olej/hamulce/klima, znaczniki opinii/AggregateRating/Review schema, baner cookies, fikcyjne opinie, wymyślone fakty/liczby/gwarancje. Nie dodawaj nowych twierdzeń; teksty marketingowe z docs-szkic/copy.md wklejasz 1:1 (już są w i18n). Nie przepisuj H1 ani copy.md bez wyraźnej potrzeby. Nie wracaj do palety papier/krem z v1.

## Zasady techniczne
- Zmieniaj tokeny (tailwind.config.ts `dia.*`, globals.css, DESIGN.md) i klasy w istniejących komponentach. Reużywaj sekcji, nie duplikuj.
- Nie dotykaj: content/blog, skryptów, schema/JSON-LD logiki, sitemap, robots, wrangler.jsonc, package.json (żadnych nowych pakietów).
- Zachowaj <html lang>, hreflang, JsonLd, alt zdjęć, nagłówki h1→h2→h3, text-wrap balance/pretty, brak scroll-reveal, tap targety ≥44px, max H1 76px, linie <80 znaków, naklejka w ramce zdjęcia.
- Kontrast WCAG AA (4.5:1 tekst zwykły, 3:1 duży). Żółty niesie TYLKO czarny tekst; biały tylko na czarnym; nigdy biały na żółtym.
- Bez git commit/push, bez npm install, bez deploy. Commity robi opiekun. Nie ruszaj /workspace/lospaisas-site ani branchy redesign/main.
