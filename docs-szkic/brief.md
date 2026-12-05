# Brief: szkic 1 redesignu lospaisastires.com (Los Paisas Tires Shop)

## Cel
Jeden szkic wizualny (concept) do pokazania właścicielowi. NIE produkcja, nie deploy, nie push. Zachowujemy cały stack (Next.js 15 + Tailwind + OpenNext), routing, i18n (ES główny na /, EN pod /en, PL pod /pl) i całą treść SEO. Zmieniamy warstwę wyglądu: layout, typografia, kolory, komponenty, rytm sekcji.

## Odbiorca i akcja
Latynoscy kierowcy w West Palm Beach (hiszpański pierwszy), szukają taniej opony, najczęściej z telefonu. Główna akcja: zadzwonić albo napisać na WhatsApp. Druga: dojechać (Maps). Pierwszy ekran na telefonie ma w 3 sekundy pokazać: llantera, usadas od $65 z montażem i balansem, otwarte dziś, [Llamar] [WhatsApp].

## Twarde fakty (1:1, nie zmieniać)
- NAP: Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415, (561) 429-4041, otwarte codziennie 8:00–19:00 (pn–nd, także niedziela).
- Używane od $65 z montażem i wyważaniem w cenie. Nowe Cosmo od $120 (katalog R15–R18). Darmowa alineacja przy zakupie 4 nowych opon.
- Ocena Google i liczba opinii TYLKO z src/data/reviews.json przez BUSINESS (src/lib/constants.ts). Nigdy nie wpisuj liczb na sztywno.
- Zdjęcia: tylko prawdziwe z public/photos (galeria /galeria). Zero stocków, zero generowanych.
- Telefon, WhatsApp (BUSINESS.whatsapp), Maps (BUSINESS.mapsDirectionsUrl) zawsze z BUSINESS.

## ZAKAZANE
InStock w schema, ceny R19, nazwy konkurencji, olej/hamulce/klima, znaczniki opinii/AggregateRating/Review schema, baner cookies, fikcyjne opinie, wymyślone fakty/liczby/gwarancje. Nie dodawaj nowych twierdzeń; teksty marketingowe dostajesz z docs-szkic/copy.md (napisane przez właściciela strategii SEO) i wklejasz 1:1. Nie przepisuj H1 poza tym, co jest w copy.md.

## Zasady techniczne
- Zmieniaj komponenty w src/components i tokeny (tailwind.config.ts, globals.css, layout/fonty). Reużywaj sekcji, nie duplikuj.
- Nie dotykaj: content/blog, skryptów, schema/JSON-LD logiki, sitemap, robots, wrangler.jsonc, package.json (żadnych nowych pakietów; fonty przez next/font/google).
- Zachowaj <html lang>, hreflang, JsonLd, alt zdjęć, nagłówki h1→h2→h3 bez przeskoków.
- Mobile first: tap targety min 44px, brak poziomego scrolla przy 390px, sticky pasek mobilny (Llamar + WhatsApp) nie zasłania treści.
- Kontrast tekstu min 4.5:1 (7:1 dla treści głównej gdzie się da).
- Bez git commit/push, bez npm install, bez deploy. Commity robi opiekun.
