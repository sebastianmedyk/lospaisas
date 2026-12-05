# Plan sekcji

## Home (ES/EN/PL, ten sam komponent HomePage)
1. Header (jasny): logo, nawigacja (Servicios, Llantas baratas, Galería, Blog, Ubicación), przełącznik języka ES/EN/PL, przycisk "Llamar". Mobile: logo + hamburger + przełącznik; sticky dolny pasek [Llamar] [WhatsApp].
2. Hero: H1 (bez zmian z i18n), pod nim tagline/subtitle z copy.md, wielka naklejka cenowa "Usadas desde $65" (red sticker, z USED_TIRE_PRICE_FROM), CTA Llamar + WhatsApp + Cómo llegar, linia "Abierto hoy 8–7 · adres", ocena Google z BUSINESS (tekst, bez schema). Duże prawdziwe zdjęcie. Mobile: zdjęcie pod nagłówkiem, CTA nad foldem.
3. Pasek cen (3 karty z copy.md): Usadas $65 / Nuevas Cosmo $120 / Alineación gratis z 4 nowymi.
4. Usługi: siatka kart ze zdjęciem (używane, nowe, balanceo, alineación, reparación, servicio móvil) → linki do stron usług. 
5. Jak to działa: 3 kroki (copy.md).
6. Pasek galerii: prawdziwe zdjęcia + link "Ver más fotos" → galeria.
7. Opinie (istniejący komponent Reviews, ocena z BUSINESS, bez schema).
8. FAQ + KeyFacts (zostaw treść, tylko styl).
9. Ubicación + horario + mapa (MapFacade/Location), CTA.
10. Stopka ciemna: NAP, godziny, linki, social.

## Podstrona: Llantas usadas (/servicios/llantas-usadas)
Hero z H1 usługi, naklejka "$65 desde", CTA, zdjęcie. Sekcja "Qué incluye" (z istniejącej treści strony), cena + warunki, zdjęcie, FAQ, pasek CTA (Llamar + WhatsApp), linki do pokrewnych usług. Ten sam system komponentów co home.

## v2 paleta (struktura bez zmian)
Te same sekcje co wyżej. Tła: prawie wszystkie `#0D0D0D`. Karty `#141414`. Jeden mocny pas żółty zostaje przy krokach („Así de fácil”) i przy końcowym CTA band — czarny tekst. Header i stopka czarne, żółty akcent (logo LP, linia, CTA).
