# brand.md — kierunek "Taller de Día" (szkic 1)

Idea: dzienne światło zamiast ciemnego letrero. Dzisiejsza strona jest czarna z żółtym i czerwonym (szyld sklepu). Szkic robi z niej jasny, ciepły, bardzo czytelny na słońcu na telefonie projekt "cenówki w warsztacie": papier, czarny tusz, żółty marker i czerwona naklejka cenowa. Duża, płaska typografia, prawdziwe zdjęcia warsztatu, ceny jako główni bohaterowie.

## Ton
Prosty, ciepły, konkretny, po ludzku (hiszpański "tú" jak dotąd). Krótko. Zero żargonu, zero korporacyjnych sloganów.

## Paleta
- Papier (tło strony): #F6F1E6
- Biel (karty): #FFFFFF
- Tusz (tekst, przyciski główne): #111111; drugorzędny tekst #4A4A4A (≥7:1 na papierze)
- Żółty marka: #F4C20D (marker/tło wyróżnień; tekst na nim ZAWSZE #111111; nigdy biały)
- Czerwień marka: #E01E1E (naklejka cenowa "Usadas", akcenty; biały tekst na wypełnieniu; mały tekst czerwony tylko #B3120F)
- Ciemny pas (stopka, 1 sekcja kontrastu): #0D0D0D z tekstem #FFFFFF i żółtym akcentem
- WhatsApp: przycisk w zielonym #1FA855 z białym tekstem (jedyne użycie zieleni) — jeśli kontrast <4.5:1 użyj #168A44.

## Typografia (max 2 rodziny, next/font/google, subset latin + latin-ext — potrzebne ñ á é í ó ú ¿ ¡ oraz ł ą ę ś ż ź ć ń ó)
- Display: wąski, ciężki, uppercase, mocny charakter (propozycje: Anton, Big Shoulders Display, Archivo Narrow/Archivo ExtraCondensed). NIE: Inter, Fraunces, Space Grotesk, Roboto, Poppins.
- Tekst: czytelny humanist/grotesk (propozycje: Figtree, Onest, Public Sans). 
- Skala: H1 hero 56–96px display (mobile 44–52), H2 36–52, body 17–18px, line-height 1.55.

## Kształty
Radius 14–20px na kartach, przyciski pill (999px). Grube 2px obrysy tuszem na kartach cenowych (styl "cenówka"). Cienie minimalne. Bez gradientów-ozdobników, bez glassmorphism, bez ikon w kolorowych kółkach, bez kickerów (małych etykiet nad nagłówkami).

## Przyciski (jeden styl każdego typu, zawsze ten sam wygląd tej samej akcji)
- Główny: czarny pill, biały tekst, "Llamar ahora (561) 429-4041".
- WhatsApp: zielony pill.
- Drugorzędny: biały pill z obrysem 2px tuszu ("Cómo llegar").

## Referencja stylu
docs-szkic/DESIGN-ref-nike.md (awesome-design-md, MIT) — bierz: kontrast ogromnego display uppercase z neutralnym chrome, pill CTA, ciasne siatki 8px, fotografia jako bohater, kolor tylko na ceny/sygnały. NIE bierz: kolorów marki, logo, zdjęć, nazw.

## Zdjęcia (tylko z public/photos, przez src/lib/photos.ts / gallery.ts)
Hero: fasada/szyld lub montaż. Usługi: odpowiednie kadry. Pasek galerii: 4–6 kadrów + link do /galeria.
