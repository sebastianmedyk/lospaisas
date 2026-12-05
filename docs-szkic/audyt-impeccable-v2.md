# Audyt Impeccable v2 (czarno-żółty) — 2026-12-05

Komenda: `DO_NOT_TRACK=1 npx impeccable detect <url>` (build lokalny, port 3931; baner cookies ukrywany automatycznie przez narzędzie).

| Strona | Przebieg 1 (przed) | Po poprawce markera H1 (lh 0.95, 76px) | Końcowy |
|---|---|---|---|
| `/` | 0 anty-wzorców | 1: `oversized-h1` (76px, 41 znaków, 29vh) | **0** |
| `/servicios/llantas-usadas` | 0 | 0 | **0** |

- `oversized-h1` pojawił się, gdy marker w H1 przestał nachodzić na linię wyżej (H1 realnie urósł). Rozwiązanie: H1 desktop 68px (lg 64px) zamiast 76px — mieści się w limicie brandu ≤76px. Copy bez zmian.
- Poza zakresem (sprawdzone dodatkowo, NIE poprawiane): `/contacto` — 6 uwag (etykiety 10,4px „Contacto”, „Más canales”, „Dirección”, „Área de servicio” poniżej 11px i reguły brandu ≥12px; eyebrow-chip nad H1; kolumna 154% wysokości ekranu). `/servicios` — 2 uwagi doradcze (pojedyncze słowo w ostatniej linii akapitu).
