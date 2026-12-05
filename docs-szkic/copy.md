# Teksty do wklejenia 1:1 (autor: strategia SEO; CC tylko wkleja do i18n.ts, nie zmienia treści)

Nowe klucze w src/lib/i18n.ts, w słowniku każdego języka: `design: { priceStrip: {...}, steps: {...} }` oraz nadpisanie hero.tagline i hero.subtitle. H1 (hero.titleLine1/2) zostaje bez zmian.

## hero.tagline / hero.subtitle
- ES tagline: "Llantas usadas desde $65. Montaje y balanceo incluidos."
- ES subtitle: "Entra sin cita, dinos tu medida y sales rodando hoy. Hablamos español e inglés. Abierto los 7 días, también domingo."
- EN tagline: "Used tires from $65. Mounting and balancing included."
- EN subtitle: "Walk in, no appointment, tell us your size and roll out today. We speak English and Spanish. Open 7 days, Sunday too."
- PL tagline: "Opony używane od $65. Montaż i wyważanie w cenie."
- PL subtitle: "Wpadnij bez umówienia, podaj rozmiar i wyjedź jeszcze dziś. Mówimy po hiszpańsku i angielsku. Otwarte 7 dni w tygodniu, także w niedzielę."

## priceStrip (3 karty) — pola: label, from, price, text
### ES
1. label "Usadas" | from "desde" | price "$65" | text "Montaje y balanceo incluidos. Revisamos cada llanta antes de montarla."
2. label "Nuevas Cosmo" | from "desde" | price "$120" | text "Medidas de catálogo R15–R18, con montaje y balanceo. Si no tenemos tu medida, la pedimos."
3. label "Alineación" | from "" | price "Gratis" | text "Al comprar 4 llantas nuevas, la alineación va por nuestra cuenta."
### EN
1. "Used" | "from" | "$65" | "Mounting and balancing included. We inspect every tire before mounting it."
2. "New Cosmo" | "from" | "$120" | "Catalog sizes R15–R18, with mounting and balancing. If we don't have your size, we order it."
3. "Alignment" | "" | "Free" | "Buy 4 new tires and the alignment is on us."
### PL
1. "Używane" | "od" | "$65" | "Montaż i wyważanie w cenie. Każdą oponę sprawdzamy przed montażem."
2. "Nowe Cosmo" | "od" | "$120" | "Rozmiary katalogowe R15–R18, z montażem i wyważaniem. Jeśli nie mamy Twojego rozmiaru, zamawiamy."
3. "Geometria" | "" | "Gratis" | "Przy zakupie 4 nowych opon geometria jest na nasz koszt."

## steps (3 kroki): title, text
### ES
1. "Llega sin cita" — "Estamos en 1114 S Military Trl, abiertos de 8 a 7 todos los días."
2. "Dinos tu medida" — "Te explicamos el trabajo y el precio antes de empezar."
3. "Montaje y balanceo" — "Tu llanta sale montada y balanceada, sin cargos ocultos."
Título de la sección: "Así de fácil"
### EN
1. "Walk in, no appointment" — "We're at 1114 S Military Trl, open 8 to 7 every day."
2. "Tell us your size" — "We explain the work and the price before we start."
3. "Mounted and balanced" — "Your tire leaves mounted and balanced, no hidden fees."
Section title: "How it works"
### PL
1. "Wpadnij bez umówienia" — "Jesteśmy pod 1114 S Military Trl, otwarci codziennie od 8 do 19."
2. "Podaj rozmiar" — "Wyjaśniamy pracę i cenę, zanim zaczniemy."
3. "Montaż i wyważanie" — "Opona wyjeżdża zamontowana i wyważona, bez ukrytych opłat."
Section title: "Jak to działa"

## CTA-y (etykiety)
ES: "Llamar ahora", "WhatsApp", "Cómo llegar" · EN: "Call now", "WhatsApp", "Directions" · PL: "Zadzwoń", "WhatsApp", "Dojazd" (istniejące klucze hero.ctaCall/ctaWhatsApp/ctaDirections mogą zostać).
