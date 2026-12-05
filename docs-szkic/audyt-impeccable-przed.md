
http://localhost:3921/
  [undersized-ui-text] 9.92px functional text "Tires Shop" (below 11px floor)
    → Interactive and content-bearing UI text (links, buttons, nav items, labels, table cells, meta rows, timecodes) below 11px is a legibility failure, not a style choice. WCAG sets no absolute pixel floor, but functional text under 11px is a defensible quality bar: it fails on high-DPI and small viewports and it degrades tap and read targets. The 11px floor holds even inside a footer; only non-interactive legal smallprint gets the softer 10px floor. Being ON the DESIGN.md size ramp does not exempt a value here: adding 8px to the ramp launders the token but not the legibility problem, and that is exactly the escape hatch this rule closes. Exempts sup/sub, visually-hidden (sr-only) text, and code/terminal contexts. Decorative letterspaced micro-labels are still functional and stay in scope.
  [oversized-h1] 92px h1, 41 chars, 44vh "Llantas usadas y nuevasen West Palm Beach"
    → A full-sentence headline set at display size ends up dominating the viewport, leaving no room for anything else above the fold. A punchy one- or two-word headline at that size is fine — the problem is a long headline blown up too large. Set long headlines smaller, or tighten the copy.
  [line-length] ~102 chars on 3 of 4 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~101 chars on 4 of 5 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~100 chars on 3 of 4 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~95 chars on 4 of 5 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~94 chars on 12 of 12 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~96 chars on 2 of 3 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~100 chars on 2 of 3 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~95 chars on 2 of 3 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~93 chars on 3 of 3 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.
  [line-length] ~86 chars on 2 of 2 rendered lines (aim for <80)
    → Text lines wider than ~80 characters are hard to read. The eye loses its place tracking back to the start of the next line, so it is measured on the lines that rendered and charged when more than one of them runs long. Add a max-width (65ch to 75ch) to text containers.

12 anti-patterns found.

── Advisory (not counted as failures) ──

http://localhost:3921/
  [unbalanced-heading] last of 2 lines is 28% as wide as the line above
    → This heading wraps with its last line far shorter than the line above, often one word alone. Set text-wrap: balance on headings so the lines come out near even, or rewrite it to fit. Keep it if the break carries weight on purpose.
  [straggler] "domingo)" alone on the last of 2 lines (20% of the measure)
    → The last line of this paragraph holds one word, which leaves a hole under the block. Set text-wrap: pretty on body copy (Chrome, Safari) to pull a word down beside it. Where a browser ignores it, edit the last sentence or bind the last two words with a no-break space. Keep it if the break is intended.
  [straggler] "privacidad" alone on the last of 2 lines (15% of the measure)
    → The last line of this paragraph holds one word, which leaves a hole under the block. Set text-wrap: pretty on body copy (Chrome, Safari) to pull a word down beside it. Where a browser ignores it, edit the last sentence or bind the last two words with a no-break space. Keep it if the break is intended.

3 advisory notes. Suppress with --no-advisory.

Hid the cookie notice consent banner on http://localhost:3921/ before scanning. Pass --no-consent-hiding to scan it.
