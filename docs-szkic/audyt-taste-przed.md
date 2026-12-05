consistency  http://localhost:3921/
--quick: not checked: scroll-linked (stepping), scroll-reveal (the reveal walk; IntersectionObserver reveals are read), hover-spill, hidden-visual, loop-pause, forms, reduced-motion, the dead-IntersectionObserver walk (hidden content is read with scripts off and under reduced motion), hover-move, street-number (--no-address), postcode (--no-address), coordinates (--no-address), company-number (--no-address), phone-number (--no-address). Still told: IntersectionObserver reveals (scroll-reveal), held sections (pinned) and CSS scroll timelines (scroll-linked); faults inside held or [data-big-scene] sections are WARNs

1440x900  15 screens  62 FAIL  30 WARN
  FAIL flush           section.bg-dia-paper.px-4 > ul.container-site.grid > li:nth-of-type(1) > a.card-price.group  "USADAS desde $65 Montaje y balanceo incl"
       its first line sits 0px under the top edge of section.bg-dia-paper.px-4, where the ground changes  [1440-15-flush.jpg]
       fix: give the section its padding at the edge where the ground changes (the closing call keeps a clear gap above the footer)
  FAIL nav             div:nth-of-type(2) > header.sticky.top-0 > div.container-site.flex > a.flex.min-w-0  "LP LOS PAISAS TIRES SHOP"
       nav link wraps to a second line  [1440-01-nav.jpg]
       fix: make the nav one bar from the content's left edge to its right edge, with every link and action inside it
  FAIL nav             header.sticky.top-0 > div.container-site.flex > nav.hidden.items-center > a.inline-flex.items-center:nth-of-type(2)  "Llantas baratas"
       nav link wraps to a second line  [1440-02-nav.jpg]
       fix: make the nav one bar from the content's left edge to its right edge, with every link and action inside it
  FAIL nav-covers      div#lp-cc  "We use cookies We use cookies that are n"
       sits on top of the text "Entra sin cita, dinos tu medida y sales " while the page scrolls: part of the line shows beside it  [1440-03-nav-covers.jpg]
       fix: make the fixed nav one opaque band across the whole screen, or let it scroll away with the page
  FAIL spill           div.container-site.grid > div.relative > div.absolute.right-2 > p.sticker.border-4  "USADAS desde $65"
       runs 52px past the left edge of the panel it sits on (div.container-site.grid > div.relative > div.relative.w-full > img.object-cover.object-center)  [1440-04-spill.jpg]
       fix: keep the box inside the panel it starts on: shrink it, or grow the panel to hold it
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(3) > div.transition.duration-700  "BALANCEO Manejo suave. El trabajo se acu"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [1440-24-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   section#services > div.container-site > div.flex.flex-wrap > div.transition.duration-700  "NUESTROS SERVICIOS"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [1440-16-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(2) > div.transition.duration-700  "NUEVAS LLANTAS NUEVAS Llantas nuevas Cos"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [1440-25-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(1) > div.transition.duration-700  "USADAS LLANTAS USADAS Usadas revisadas c"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [1440-26-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(4) > div.transition.duration-700  "ALINEACIÓN / GEOMETRÍA Alineación de pre"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [1440-27-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(6) > div.transition.duration-700  "DOMICILIO EN PALM BEACH COUNTY ¿No puede"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [1440-28-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(5) > div.transition.duration-700  "REPARACIÓN Y VULCANIZACIÓN Parche y vulc"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [1440-29-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   section#reviews > div.container-site > div.transition.duration-700  "LO QUE DICEN EN GOOGLE Algunas opiniones"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [1440-37-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL no-visual       main#main-content > section.bg-dia-paper.px-4  "USADAS desde $65 Montaje y balanceo incl"
       no picture, effect or mock in this section; a feature section needs a visual  [1440-17-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL no-visual       section#steps  "ASÍ DE FÁCIL"
       no picture, effect or mock in this section; a feature section needs a visual  [1440-32-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL no-visual       section#about  "UN TALLER SOLO DE LLANTAS EN S MILITARY "
       no picture, effect or mock in this section; a feature section needs a visual  [1440-46-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL no-visual       section#key-facts  "SOBRE LOS PAISAS TIRES SHOP"
       no picture, effect or mock in this section; a feature section needs a visual  [1440-49-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL text-only       section#reviews  "LO QUE DICEN EN GOOGLE"
       the quote section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)  [1440-42-text-only.jpg]
       fix: give the section a visual: a photograph that fits, the real icons, or a UI fragment on a ground
  FAIL text-only       section#faq  "PREGUNTAS FRECUENTES"
       the section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)  [1440-52-text-only.jpg]
       fix: give the section a visual: a photograph that fits, the real icons, or a UI fragment on a ground
  FAIL card-visual     section#steps > div.container-site > ol.mt-8.grid  "1 LLEGA SIN CITA Estamos en 1114 S Milit"
       3 cards hold only text: no picture, icon, UI fragment or effect in any of them  [1440-33-card-visual.jpg]
       fix: give the cards a visual: an inset panel with a UI fragment, a photograph or real icons
  FAIL card-family     section#key-facts > div.container-site.relative > div.mt-8.space-y-6  "¿Hay una tienda de llantas abierta el do"
       3 cards of one kind (.mt-8) set their titles in 2 faces: figtree (1, like "¿Hay una tienda de llant"), anton (2, like "LLANTAS USADAS")  [1440-50-card-family.jpg]
       fix: draw one card part one way: one fill and one title face for every card of a kind (one featured card may differ)
  FAIL card-layout     section#gallery > div.container-site > div.grid.gap-3
       6 of 6 cards drawn one way (one panel, ground, placement and fragment): copies of one card  [1440-38-card-layout.jpg]
       fix: a card layout at most twice on a page: build the other sections another way
  FAIL button-styles   (one screen)
       5 button styles on one screen: pill, fill #ffffff, outline #111111 ("Cómo Llegar"); pill, fill #111111 ("Llamar"); pill, fill #157f3f ("WhatsApp"); soft, fill #ffffff, outline #1d1d1b ("Reject all"); soft, fill #1d1d1b, outline #1d1d1b ("Accept all"); the odd ones out: "WhatsApp", "Reject all", "Accept all"  [1440-05-button-styles.jpg]
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL button-styles   (the page)
       5 button styles on the page: pill, fill #111111 x3 ("Llamar"); pill, fill #157f3f x2 ("WhatsApp"); pill, fill #ffffff, outline #111111 x6 ("Cómo Llegar"); soft, fill #ffffff, outline #1d1d1b x2 ("Reject all"); soft, fill #1d1d1b, outline #1d1d1b x1 ("Accept all")  [1440-06-button-styles.jpg]
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL copy-headings   h2#services-heading  "NUESTROS SERVICIOS"
       "NUESTROS SERVICIOS" names no product, part, place or section (10 headings like it; at most one brand line per page) (and 9 more like it: "BALANCEO", "ALINEACIÓN / GEOMETRÍA", "REPARACIÓN Y VULCANIZACI", "ASÍ DE FÁCIL", ...)  [1440-18-copy-headings.jpg]
       fix: name the thing in every heading: the product, a part, the place or a section noun
  FAIL copy-actions    div.container-site.grid > div:nth-of-type(1) > div.grid.grid-cols-2 > a.pill-ghost.px-4  "Cómo Llegar"
       3 actions in the hero ("Llamar Ahora (561) 429-4041", "WhatsApp", "Cómo Llegar"); at most 2  [1440-07-copy-actions.jpg]
       fix: few actions, one wording: at most 2 in the hero, the main action word for word in nav, hero and close
  FAIL heading-scale   div.transition.duration-700 > a.card-dia.group > span.flex.flex-1 > h3.display.text-dia-ink  "LLANTAS USADAS"
       h3 headings in 3 sizes, 18px ("¿Hay una tienda de llant") to 28px (x1.56)  [1440-30-heading-scale.jpg]
       fix: size headings by level: the h1 largest, one size per level, each level below the one above
  FAIL off-grid        section#key-facts > div.container-site.relative > nav.mt-8.flex > span.self-center.text-dia-ink-2:nth-of-type(4)  "·"
       left edge at 742px, 10px off a common edge of its section at 732px (5 elements, like li:nth-of-type(4))  [1440-51-off-grid.jpg]
       fix: move it onto the page margin, or the column edge its section uses
  FAIL tilt            div.container-site.grid > div.relative > div.absolute.right-2 > p.sticker.border-4  "USADAS desde $65"
       rotated -7.0°  [1440-08-tilt.jpg]
       fix: set it straight
  FAIL hole            div.container-site > div.mt-10.grid > div > figure.card-dia.flex  "★★★★★ “Siempre que llego a este lugar es"
       an empty band 261px tall across the card (51% of its height), with content above and below it  [1440-43-hole.jpg]
       fix: close the empty space: move the content together, or give the space the visual it lacks
  FAIL section-tile    section#reviews  "LO QUE DICEN EN GOOGLE"
       the section is 1225px tall (1.36 screens at 1440x900), not one screen or two: the screen one screen on from its top (scroll 4558px) shows 325px of it and 575px of the next section, its heading "UN TALLER SOLO DE LLANTAS EN S" on screen  [1440-57-section-tile.jpg]
       fix: set every section after the hero to one screen or two (height: calc(var(--h,1) * 100vh)) and fit its content above --padb
  FAIL section-tile    section#about  "UN TALLER SOLO DE LLANTAS EN S MILITARY "
       the section is 1067px tall (1.19 screens at 1440x900), not one screen or two: the screen one screen on from its top (scroll 5783px) shows 167px of it and 733px of the next section, its heading "SOBRE LOS PAISAS TIRES SHOP" on screen  [1440-58-section-tile.jpg]
       fix: set every section after the hero to one screen or two (height: calc(var(--h,1) * 100vh)) and fit its content above --padb
  FAIL section-tile    section#key-facts  "SOBRE LOS PAISAS TIRES SHOP"
       the section is 1642px tall (1.82 screens at 1440x900), not one screen or two: the screen one screen on from its top (scroll 6850px) shows 743px of it and 157px of the next section, its heading "PREGUNTAS FRECUENTES" on screen  [1440-59-section-tile.jpg]
       fix: set every section after the hero to one screen or two (height: calc(var(--h,1) * 100vh)) and fit its content above --padb
  FAIL focus-visible   div:nth-of-type(2) > header.sticky.top-0 > a.skip-to-content  "Saltar al contenido"
       Tab stop 1, a "Saltar al contenido": its focus change is faint: 1.33:1 against the ground, 3:1 needed  [1440-61-focus-visible.jpg]
       fix: keep the kit's ring (system.css :focus-visible, 2px in --action, there at once); a control that hides itself shows on focus
  FAIL focus-hidden    section.bg-dia-paper.px-4:nth-of-type(2) > ul.container-site.grid > li:nth-of-type(2) > a.card-price.group  "Nuevas Cosmo desde $120 Medidas de catál"
       Tab stop 19, "Nuevas Cosmo desde $120 Medidas de catálogo R15–R1" is wholly under div#lp-cc: a keyboard user cannot see where they are  [1440-66-focus-hidden.jpg]
       fix: a focused control must stay in view: nothing fixed may cover it (the header is opaque and --nav tall; leave room under it)
  FAIL map-link        div.container-site.grid > div:nth-of-type(1) > div.grid.grid-cols-2 > a.pill-ghost.px-4:nth-of-type(3)  "Cómo Llegar"
       "Cómo Llegar" promises directions but its search ("1114 S Military Trl, West Palm Beach, FL 33415") holds no street: a map of a district or a town shows nobody the door (and 1 more link with the same search)  [1440-09-map-link.jpg]
       fix: with a street from the brief, "Get directions" to its search; a district only: "See the area"; a town only: no map link
  WARN cut-text        li:nth-of-type(2) > a.card-price.group > span.mt-4.flex > span.display.leading-none  "$120"
       sits across the edge of a panel behind it  [1440-19-cut-text.jpg]
       fix: give the text room: no overflow clipping a line, no line past its box
  WARN no-visual       section#top  "LLANTAS USADAS Y NUEVAS EN WEST PALM BEA"
       pictures, effects and mocks cover 23% of this section; a feature section needs a visual (about 25% or more)  [1440-10-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  WARN card-visual     main#main-content > section.bg-dia-paper.px-4 > ul.container-site.grid  "USADAS desde $65 Montaje y balanceo incl"
       3 cards hold only text: no picture, icon, UI fragment or effect in any of them  [1440-20-card-visual.jpg]
       fix: give the cards a visual: an inset panel with a UI fragment, a photograph or real icons
  WARN copy-buttons    div:nth-of-type(2) > header.sticky.top-0 > a.skip-to-content  "SALTAR AL CONTENIDO"
       "SALTAR AL CONTENIDO" does not start with a verb (book, buy, try, start, get, see...) (and 11 more like it: "Llamar", "Llamar Ahora (561) 429-4", "WhatsApp", "Cómo Llegar", ...)
       fix: label buttons with a verb and what the visitor gets ("Book a room", "Start free trial")
  WARN copy-buttons    section#reviews > div.container-site > div.mt-8.flex > a.pill-ghost.w-full:nth-of-type(2)  "Ver reseñas en Google (4.4 ★, 304)"
       "Ver reseñas en Google (4.4 ★, 304)" is 7 words (1 to 5)  [1440-47-copy-buttons.jpg]
       fix: label buttons with a verb and what the visitor gets ("Book a room", "Start free trial")
  WARN copy-actions    (the page)
       12 different button labels on the page (at most 10)
       fix: few actions, one wording: at most 2 in the hero, the main action word for word in nav, hero and close
  WARN copy-actions    header.sticky.top-0 > div.container-site.flex > div.flex.shrink-0 > a.pill-call.hidden  "Llamar"
       2 labels for one target tel:+15614294041: "Llamar", "Llamar Ahora (561) 429-4041"  [1440-11-copy-actions.jpg]
       fix: few actions, one wording: at most 2 in the hero, the main action word for word in nav, hero and close
  WARN copy-actions    (the page)
       the main action "Llamar ahora" does not read word for word the same in the nav or hero and the closing section
       fix: few actions, one wording: at most 2 in the hero, the main action word for word in nav, hero and close
  WARN off-grid        h2#key-facts-heading  "SOBRE LOS PAISAS TIRES SHOP"
       two common left edges of one section 20px apart: 336px (3 elements, like this one) and 356px (15)  [1440-48-off-grid.jpg]
       fix: move it onto the page margin, or the column edge its section uses
  WARN section-gaps    section#top / main#main-content > section.bg-dia-paper.px-4
       90px between these sections, -49% against the median 177px  [1440-21-section-gaps.jpg]
       fix: use one gap between sections (all within 25% of each other)
  WARN photo-set       div.transition.duration-700 > a.card-dia.group > span.relative.block > img.object-cover.transition  "flat-tire-repair-west-palm-beach-los-pai"
       13 photographs in more than one look: warm and cool photographs mixed (b* -7 to +9); the odd one out is flat-tire-repair-west-palm-beach-los-paisas-10-480.webp  [1440-31-photo-set.jpg]
       fix: grade the photographs to one look (light, colour, warmth), or replace the odd one out
  WARN nav-family      div:nth-of-type(2) > header.sticky.top-0
       the nav's links come in 2 sizes (15, 12px)  [1440-12-nav-family.jpg]
       fix: keep one nav on every screen: the same bar, fill, links and type
  WARN link-styles     section#top > div.container-site.grid > div:nth-of-type(1) > a.inline-flex.items-center  "4.4 Google · 304 reseñas"
       text links in 3 looks: no line, regular (1, like "4.4 Google · 304 res"); underline, bold (12, like "llantas usadas en We"); no line, bold (3, like "@lospaisaswpb")  [1440-22-link-styles.jpg]
       fix: give text links one look wherever they sit: one underline, one weight
  WARN stranded-action section#services > div.container-site > div.flex.flex-wrap > a.pill-ghost  "Todos los servicios"
       stands 563px across from the nearest text of its block ("NUESTROS SERVICIOS") (and 1 more like it: "Ver más fotos del taller")  [1440-23-stranded-action.jpg]
       fix: put the button under or beside the text it belongs to
  WARN fade-cut        div.container-site > ol.mt-8.grid > li.rounded-card.border-2:nth-of-type(2) > p.mt-2.leading-relaxed  "Te explicamos el trabajo y el precio ant"
       a line of li.rounded-card.border-2:nth-of-type(2) fades out under its edge ("Te explicamos el traba"): drawn at a fraction of #4a4a4a on #ffffff, half-erased  [1440-34-fade-cut.jpg]
       fix: fit the mock's rows inside its panel (fewer rows, a taller panel), or end the fade below the last whole row: no row half-erased
  WARN fade-cut        div.container-site > ol.mt-8.grid > li.rounded-card.border-2:nth-of-type(3) > p.mt-2.leading-relaxed  "Tu llanta sale montada y balanceada, sin"
       a line of li.rounded-card.border-2:nth-of-type(3) fades out under its edge ("Tu llanta sale montada"): drawn at a fraction of #4a4a4a on #ffffff, half-erased  [1440-35-fade-cut.jpg]
       fix: fit the mock's rows inside its panel (fewer rows, a taller panel), or end the fade below the last whole row: no row half-erased
  WARN fade-cut        ul.grid.gap-4:nth-of-type(2) > li:nth-of-type(2) > figure.card-dia.flex > blockquote.mt-3.flex-1  "“Excelente servicio y disponibilidad 👍�"
       a line of figure.card-dia.flex fades out under its edge ("“Excelente servicio y "): drawn at a fraction of #111111 on #ffffff, half-erased  [1440-44-fade-cut.jpg]
       fix: fit the mock's rows inside its panel (fewer rows, a taller panel), or end the fade below the last whole row: no row half-erased
  WARN fade-cut        ul.grid.gap-4:nth-of-type(2) > li:nth-of-type(3) > figure.card-dia.flex > blockquote.mt-3.flex-1  "“Excelente atención”"
       a line of figure.card-dia.flex fades out under its edge ("“Excelente atención”"): drawn at a fraction of #111111 on #ffffff, half-erased  [1440-45-fade-cut.jpg]
       fix: fit the mock's rows inside its panel (fewer rows, a taller panel), or end the fade below the last whole row: no row half-erased
  WARN copy-length     section#top > div.container-site.grid > div:nth-of-type(1) > h1.fade-up.display  "LLANTAS USADAS Y NUEVAS EN WEST PALM BEA"
       a headline of 8 words on 4 lines at 92px: a paragraph set in display type  [1440-13-copy-length.jpg]
       fix: cut the heading to one short line (2 to 12 words) and move the rest into the text under it
  WARN photo-repeat    div.container-site > div.grid.gap-3 > figure.overflow-hidden.rounded-card:nth-of-type(4) > img.h-auto.w-full  "used-tires-stacked-inside-shop-west-palm"
       the photograph used-tires-stacked-inside-shop-west-palm-beach-los is shown 2 times on the page: a picture the visitor has already seen  [1440-39-photo-repeat.jpg]
       fix: show each photograph once: a different picture of what this section names, or none
  WARN photo-repeat    div.container-site > div.grid.gap-3 > figure.overflow-hidden.rounded-card:nth-of-type(2) > img.h-auto.w-full  "new-tires-rack-west-palm-beach-los-paisa"
       the photograph new-tires-rack-west-palm-beach-los-paisas.webp is shown 2 times on the page: a picture the visitor has already seen  [1440-40-photo-repeat.jpg]
       fix: show each photograph once: a different picture of what this section names, or none
  WARN photo-repeat    div.container-site > div.grid.gap-3 > figure.overflow-hidden.rounded-card:nth-of-type(5) > img.h-auto.w-full  "wheel-alignment-rack-bay-west-palm-beach"
       the photograph wheel-alignment-rack-bay-west-palm-beach-los-paisa is shown 2 times on the page: a picture the visitor has already seen  [1440-41-photo-repeat.jpg]
       fix: show each photograph once: a different picture of what this section names, or none
  WARN split-align     section#top > div.container-site.grid  "LLANTAS USADAS Y NUEVAS EN WEST PALM BEA"
       the picture beside "LLANTAS USADAS Y NUEVAS EN WES" sits centred on a text column 174px taller: its top and bottom line up with nothing  [1440-14-split-align.jpg]
       fix: set the picture's top on the heading's top (align-items: start), or let it run the column's full height
  WARN one-screen      section#steps  "ASÍ DE FÁCIL"
       2 sections are shorter than the screen, so the next one's heading or picture shows with them: "ASÍ DE FÁCIL" is 483px of the 781px under the nav, and "GALERÍA" shows below it ("GALERÍA")  [1440-36-one-screen.jpg]
       fix: give each section the screen (min-height: 100svh less the nav, its content centred), or join two short ones into one
  WARN moment-none     (the page)
       a service page (--type) deals no moment: every kind carries one, two on a long page (moments.md)
       fix: deal one (moments.mjs pick --page service --photo) and mount it in its own section
  WARN focus-visible   header.sticky.top-0 > div.container-site.flex > nav.hidden.items-center > a.inline-flex.items-center:nth-of-type(1)  "Servicios"
       Tab stop 3, a "Servicios": its focus ring fades in instead of showing at once  [1440-62-focus-visible.jpg]
       fix: keep the kit's ring (system.css :focus-visible, 2px in --action, there at once); a control that hides itself shows on focus
  WARN focus-visible   header.sticky.top-0 > div.container-site.flex > nav.hidden.items-center > a.inline-flex.items-center:nth-of-type(2)  "Llantas baratas"
       Tab stop 4, a "Llantas baratas": its focus ring fades in instead of showing at once  [1440-63-focus-visible.jpg]
       fix: keep the kit's ring (system.css :focus-visible, 2px in --action, there at once); a control that hides itself shows on focus
  WARN focus-visible   header.sticky.top-0 > div.container-site.flex > nav.hidden.items-center > a.inline-flex.items-center:nth-of-type(3)  "Catálogo"
       Tab stop 5, a "Catálogo": its focus ring fades in instead of showing at once  [1440-64-focus-visible.jpg]
       fix: keep the kit's ring (system.css :focus-visible, 2px in --action, there at once); a control that hides itself shows on focus
  WARN focus-hidden    section#top > div.container-site.grid > div:nth-of-type(1) > a.inline-flex.items-center  "Google 4.4, 304 Reseñas"
       Tab stop 17, "Google 4.4, 304 Reseñas" is partly under div#lp-cc: a keyboard user cannot see where they are  [1440-65-focus-hidden.jpg]
       fix: a focused control must stay in view: nothing fixed may cover it (the header is opaque and --nav tall; leave room under it)
  WARN focus-hidden    ul.grid.gap-4 > li:nth-of-type(2) > div.transition.duration-700 > a.card-dia.group  "Estantes de llantas nuevas con etiquetas"
       Tab stop 23, "Estantes de llantas nuevas con etiquetas del fabri" is partly under div#lp-cc: a keyboard user cannot see where they are  [1440-67-focus-hidden.jpg]
       fix: a focused control must stay in view: nothing fixed may cover it (the header is opaque and --nav tall; leave room under it)
  FAIL hero-screen     section#top  "Llantas usadas y nuevasen West Palm Beac"
       the hero ends at 984px on a 900px screen, 84px below the fold: it ends at the fold, 1px either way (SR-1)  [1440-rhythm-01-hero-screen.jpg]
       fix: make the hero exactly one screen (height: 100svh, its content fitted inside), never taller or shorter
  FAIL section-height  main#main-content > section.bg-dia-paper.px-4  "Usadasdesde$65Montaje y balanceo incluid"
       the section is 381px tall (0.4 screens), 519px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)  [1440-rhythm-02-section-height.jpg]
       fix: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit
  FAIL section-height  section#services  "Nuestros ServiciosTodos los serviciosUsa"
       the section is 1352px tall (1.5 screens), 448px short of two screens (1800px): every section after the hero is one screen or two, 2px either way (SR-2)
       fix: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit
  FAIL section-height  div:nth-of-type(2) > footer.border-t-4.border-dia-yellow  "Los Paisas Tires ShopLlantas nuevas y us"
       the section is 458px tall (0.5 screens), 442px short of one screen (900px): every section after the hero is one screen or two, 2px either way (and 7 more like it: "GaleríaVer más fotos del", "Así de fácil1Llega sin c", "Lo que dicen en GoogleAl") (SR-2)
       fix: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit
  FAIL section-height  section#services  "Nuestros ServiciosTodos los serviciosUsa"
       the section starts at 1365px, 435px above the screen grid (2 x 900px): sections start on whole screens (SR-2)
       fix: make every section above it exactly one or two screens tall, so this one starts on a whole screen
  FAIL section-height  section#gallery  "GaleríaVer más fotos del taller →"
       the section starts at 3200px, 400px above the screen grid (4 x 900px): sections start on whole screens (SR-2)
       fix: make every section above it exactly one or two screens tall, so this one starts on a whole screen
  FAIL section-height  section#faq  "Preguntas frecuentesPreguntas frecuentes"
       the section starts at 7593px, 393px below the screen grid (8 x 900px): sections start on whole screens (and 8 more like it: "Un taller solo de llanta", "EncuéntranosEn el corred", "Sobre Los Paisas Tires S") (SR-2)
       fix: make every section above it exactly one or two screens tall, so this one starts on a whole screen
  FAIL section-height  div:nth-of-type(2) > footer.border-t-4.border-dia-yellow  "Los Paisas Tires ShopLlantas nuevas y us"
       the section's content does not fit it: its lowest content ends 394px below its top, past 386px (the section less 72px of bottom padding) (SR-2)
       fix: fit the content above the section's bottom padding (--padb), or make it two screens (.g2) in two groups
  FAIL one-section     section#steps  "Así de fácil1Llega sin citaEstamos en 11"
       the screen at scroll 2700px (stride 3) shows 381px of section 4 and the content of 2 sections, over 24px each beside section 5: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)  [1440-rhythm-03-one-section.jpg]
       fix: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks
  FAIL one-section     h2#location-heading  "Encuéntranos"
       the screen at scroll 9000px (stride 10) shows 366px of section 10 and the heading of section 10 whole and the content of 2 sections, over 24px each beside section 9: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
       fix: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks
  FAIL one-section     section#steps  "Así de fácil1Llega sin citaEstamos en 11"
       the screen at scroll 2717px (the top of section 4) shows 364px of section 4 and the content of 2 sections, over 24px each beside section 5: a screen shows one section (another may peek 8px, 24px WARN) (and 8 more like it: scroll 5400px, scroll 900px, scroll 3200px) (SR-4)
       fix: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks
  FAIL one-section     section#services > div.container-site > a.group.mt-6  "Las llantas más baratasUsadas desde $65,"
       a band: a box 80% of the section wide on a ground of its own that holds only text: the section's own ground is the band (SR-4)
       fix: put every block of <main> in a <section>, and give a band its own section instead of a ground inside one
  FAIL one-heading     h2#steps-heading  "Así de fácil"
       headings of two sections show whole on one screen at 19 of 203 scroll positions (9.4%; at scroll 2000, 2050, 2100, 2150px), here with "→": at most 3% on a desktop (SR-5)  [1440-rhythm-04-one-heading.jpg]
       fix: make the sections one screen tall so their headings sit a screen apart and two never share one
  FAIL container-edges section#key-facts  "Sobre Los Paisas Tires ShopQuiénes somos"
       the content of section 8 runs 336px from the left and 336px from the right (read from its outermost blocks: no .wrap): the page's container starts at 144px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6)  [1440-rhythm-05-container-edges.jpg]
       fix: use one container on every section and the nav (.wrap): one margin left and right, 64-120px on a desktop, 16-24px on a phone
  FAIL container-edges div:nth-of-type(2) > header.sticky.top-0  "Saltar al contenidoLPLos PaisasTires Sho"
       the nav's content runs 16px from the left and 176px from the right (read from its outermost blocks: no .wrap): the page's container starts at 144px; 16 and 176px are not one margin; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (and 10 more like it: "Llantas usadas y nuevase", "Usadasdesde$65Montaje y ", "Nuestros ServiciosTodos ") (SR-6)
       fix: use one container on every section and the nav (.wrap): one margin left and right, 64-120px on a desktop, 16-24px on a phone
  FAIL container-edges div:nth-of-type(2)  "{"@context":"https://schema.org","@type""
       a <div> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)
       fix: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing
  FAIL container-edges div#lp-cc  "We use cookiesWe use cookies that are ne"
       a <div> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (and 11 more like it: "Llantas usadas y nuevase", "Usadasdesde$65Montaje y ", "Nuestros ServiciosTodos ") (SR-6)
       fix: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing
  FAIL container-edges div:nth-of-type(2) > header.sticky.top-0 > a.skip-to-content  "Saltar al contenido"
       a box runs 16-215px, outside the container lines of the nav at 144-1296px: full width is for background layers and grounds only (SR-6)
       fix: keep it inside the container lines (.wrap): full width is for background layers and grounds only
  FAIL container-edges div:nth-of-type(2) > header.sticky.top-0 > a.skip-to-content  "Saltar al contenido"
       "Saltar al contenido" runs 32-199px, outside the container lines of the nav at 144-1296px: full width is for background layers and grounds only (SR-6)
       fix: keep it inside the container lines (.wrap): full width is for background layers and grounds only
  FAIL container-edges div.container-site.px-4 > div.flex.flex-col > div.flex.flex-col > p.text-xs  "© 2026 Los Paisas Tires Shop. Todos los "
       1 text block starts on a left line at x 866, 722px from the container's left: text starts on the container's left, or on one split line (x 634, 732, 830) (and 10 more like it: x 842, x 357, x 336) (SR-6)
       fix: start the text on the container's left, or on the one split line every split shares
  FAIL container-edges div.container-site > div.mt-10.grid > div > figure.card-dia.flex  "★★★★★“Siempre que llego a este lugar es "
       a box over half the container wide runs 144-809px, not on the container's lines at 144-1296px (and 21 more like it: "¿Dónde encuentro las lla", "¿Dónde está Los Paisas T", "¿Los Paisas Tires Shop a") (SR-6)
       fix: run the picture or box from the container's left line to its right line, or put it in a row or a split
  FAIL split-pair      section#top > div.container-site.grid  "Llantas usadas y nuevasen West Palm Beac"
       the two columns of the split start 96px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (SR-8)  [1440-rhythm-06-split-pair.jpg]
       fix: top-align both columns of the split (align-items: start)
  FAIL split-pair      div:nth-of-type(2) > footer.border-t-4.border-dia-yellow > div.container-site.px-4 > div.flex.flex-col  "Los Paisas Tires ShopLlantas nuevas y us"
       the split's columns are off the page's one pair of lines: its right column starts at x 866, the first split's at 834; its right column starts at x 866, on none of the split lines 634 (k=5), 732 (k=6), 830 (k=7) (SR-8)
       fix: start every split's right column on one shared line (wrap.left + k x (width + 24) / 12, k 5, 6 or 7; 6 on a place page) and end the left one 24px before it
  FAIL split-pair      section#top > div.container-site.grid  "Llantas usadas y nuevasen West Palm Beac"
       the split's columns are off the page's one pair of lines: its right column starts at x 834, on none of the split lines 634 (k=5), 732 (k=6), 830 (k=7) (SR-8)
       fix: start every split's right column on one shared line (wrap.left + k x (width + 24) / 12, k 5, 6 or 7; 6 on a place page) and end the left one 24px before it
  FAIL split-pair      section#top > div.container-site.grid  "Llantas usadas y nuevasen West Palm Beac"
       the split does not run edge to edge on the container: its left column starts at 176px, the container's left at 144px; its right column ends at 1264px, the container's right at 1296px (SR-8)
       fix: run the split from the container's left line to its right line
  FAIL split-pair      div:nth-of-type(2) > footer.border-t-4.border-dia-yellow > div.container-site.px-4 > div.flex.flex-col  "Los Paisas Tires ShopLlantas nuevas y us"
       the split does not run edge to edge on the container: its left column starts at 176px, the container's left at 144px; its right column ends at 1264px, the container's right at 1296px (SR-8)
       fix: run the split from the container's left line to its right line

390x844  25 screens  28 FAIL  18 WARN
  FAIL flush           section.bg-dia-paper.px-4 > ul.container-site.grid > li:nth-of-type(1) > a.card-price.group  "USADAS desde $65 Montaje y balanceo incl"
       its first line sits 0px under the top edge of section.bg-dia-paper.px-4, where the ground changes  [390-10-flush.jpg]
       fix: give the section its padding at the edge where the ground changes (the closing call keeps a clear gap above the footer)
  FAIL nav             div:nth-of-type(2) > header.sticky.top-0 > div.container-site.flex > a.flex.min-w-0  "LP LOS PAISAS TIRES SHOP"
       nav link wraps to a second line  [390-01-nav.jpg]
       fix: make the nav one bar from the content's left edge to its right edge, with every link and action inside it
  FAIL nav-covers      div#lp-cc  "We use cookies We use cookies that are n"
       sits on top of the text "Política de privacidad" while the page scrolls: part of the line shows beside it  [390-45-nav-covers.jpg]
       fix: make the fixed nav one opaque band across the whole screen, or let it scroll away with the page
  FAIL spill           div.container-site.grid > div.relative > div.absolute.right-2 > p.sticker.border-4  "USADAS desde $65"
       runs 26px past the top edge of the panel it sits on (div.container-site.grid > div.relative > div.relative.w-full > img.object-cover.object-center)  [390-11-spill.jpg]
       fix: keep the box inside the panel it starts on: shrink it, or grow the panel to hold it
  FAIL collide         div#lp-cc  "We use cookies We use cookies that are n"
       at the end of the page the fixed bar covers "@lospaisaswpb": the page cannot scroll further, so it stays under the bar  [390-46-collide.jpg]
       fix: on a phone nothing lies on anything else: let the section grow with its content (min-height for its screens, never a fixed height; --hm: 2 when it needs two) or cut what it holds; keep pictures and cards off the buttons; pad the page under a fixed bar by the bar's height (top: the first section; end: the footer)
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(1) > div.transition.duration-700  "USADAS LLANTAS USADAS Usadas revisadas c"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [390-18-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   section#services > div.container-site > div.flex.flex-wrap > div.transition.duration-700  "NUESTROS SERVICIOS"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [390-16-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(2) > div.transition.duration-700  "NUEVAS LLANTAS NUEVAS Llantas nuevas Cos"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [390-19-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(3) > div.transition.duration-700  "BALANCEO Manejo suave. El trabajo se acu"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [390-22-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(4) > div.transition.duration-700  "ALINEACIÓN / GEOMETRÍA Alineación de pre"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [390-23-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(5) > div.transition.duration-700  "REPARACIÓN Y VULCANIZACIÓN Parche y vulc"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [390-24-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   div.mt-8 > ul.grid.gap-4 > li:nth-of-type(6) > div.transition.duration-700  "DOMICILIO EN PALM BEACH COUNTY ¿No puede"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [390-25-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL scroll-reveal   section#reviews > div.container-site > div.transition.duration-700  "LO QUE DICEN EN GOOGLE Algunas opiniones"
       starts "opacity" (0.7 s) the moment it is scrolled into view (an IntersectionObserver)  [390-32-scroll-reveal.jpg]
       fix: show it at rest: no fade, rise or unmask when it is scrolled into view
  FAIL no-visual       main#main-content > section.bg-dia-paper.px-4  "USADAS desde $65 Montaje y balanceo incl"
       no picture, effect or mock in this section; a feature section needs a visual  [390-12-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL no-visual       section#steps  "ASÍ DE FÁCIL"
       no picture, effect or mock in this section; a feature section needs a visual  [390-26-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL no-visual       section#about  "UN TALLER SOLO DE LLANTAS EN S MILITARY "
       no picture, effect or mock in this section; a feature section needs a visual  [390-38-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL no-visual       section#key-facts  "SOBRE LOS PAISAS TIRES SHOP"
       no picture, effect or mock in this section; a feature section needs a visual  [390-39-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  FAIL text-only       section#reviews  "LO QUE DICEN EN GOOGLE"
       the quote section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)  [390-36-text-only.jpg]
       fix: give the section a visual: a photograph that fits, the real icons, or a UI fragment on a ground
  FAIL text-only       section#faq  "PREGUNTAS FRECUENTES"
       the section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)  [390-41-text-only.jpg]
       fix: give the section a visual: a photograph that fits, the real icons, or a UI fragment on a ground
  FAIL card-visual     section#steps > div.container-site > ol.mt-8.grid  "1 LLEGA SIN CITA Estamos en 1114 S Milit"
       3 cards hold only text: no picture, icon, UI fragment or effect in any of them  [390-27-card-visual.jpg]
       fix: give the cards a visual: an inset panel with a UI fragment, a photograph or real icons
  FAIL card-layout     section#gallery > div.container-site > div.grid.gap-3
       6 of 6 cards drawn one way (one panel, ground, placement and fragment): copies of one card  [390-28-card-layout.jpg]
       fix: a card layout at most twice on a page: build the other sections another way
  FAIL button-styles   (one screen)
       5 button styles on one screen: pill, fill #ffffff, outline #111111 ("Menú"); pill, fill #111111 ("Llamar Ahora (561) 429-4041"); pill, fill #157f3f ("WhatsApp"); soft, fill #ffffff, outline #1d1d1b ("Reject all"); soft, fill #1d1d1b, outline #1d1d1b ("Accept all"); the odd ones out: "WhatsApp", "Reject all", "Accept all"  [390-02-button-styles.jpg]
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL button-styles   (the page)
       5 button styles on the page: pill, fill #ffffff, outline #111111 x7 ("Menú"); pill, fill #111111 x3 ("Llamar Ahora (561) 429-4041"); pill, fill #157f3f x3 ("WhatsApp"); soft, fill #ffffff, outline #1d1d1b x2 ("Reject all"); soft, fill #1d1d1b, outline #1d1d1b x1 ("Accept all")  [390-03-button-styles.jpg]
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL copy-actions    div.container-site.grid > div:nth-of-type(1) > div.grid.grid-cols-2 > a.pill-ghost.px-4  "Cómo Llegar"
       3 actions in the hero ("Llamar Ahora (561) 429-4041", "WhatsApp", "Cómo Llegar"); at most 2  [390-04-copy-actions.jpg]
       fix: few actions, one wording: at most 2 in the hero, the main action word for word in nav, hero and close
  FAIL heading-scale   div.transition.duration-700 > a.card-dia.group > span.flex.flex-1 > h3.display.text-dia-ink  "LLANTAS USADAS"
       h3 headings in 4 sizes, 18px ("¿Hay una tienda de llant") to 28px (x1.56)  [390-20-heading-scale.jpg]
       fix: size headings by level: the h1 largest, one size per level, each level below the one above
  FAIL heading-scale   div.container-site > div.transition.duration-700 > p.mt-5.flex > span.display.leading-none  "4.4"
       the figure "4.4" is set at 56px, larger than the h1 (44px)  [390-33-heading-scale.jpg]
       fix: set figures below the h1: a stat reads as data, not as the headline
  FAIL off-grid        div.container-site.relative > div.mt-8.space-y-6 > article.border-l-4.border-dia-yellow:nth-of-type(1) > h3.text-lg.font-bold  "¿Hay una tienda de llantas abierta el do"
       left edge at 36px, 20px off the page margin at 16px (103 elements, like div.card-price.mt-8); 14 more in this section off the grid too (p.mt-2.leading-relaxed at 36px, h3.text-lg.font-bold at 36px, p.mt-2.leading-relaxed at 36px, h3.text-lg.font-bold at 36px, ...)  [390-40-off-grid.jpg]
       fix: move it onto the page margin, or the column edge its section uses
  FAIL tilt            div.container-site.grid > div.relative > div.absolute.right-2 > p.sticker.border-4  "USADAS desde $65"
       rotated -7.0°  [390-13-tilt.jpg]
       fix: set it straight
  WARN nav             div:nth-of-type(2) > header.sticky.top-0 > div.container-site.flex > a.flex.min-w-0  "LP LOS PAISAS TIRES SHOP"
       the nav is lopsided: its first item starts 13px inside the content's edge (16px), while its last ends on the other edge  [390-05-nav.jpg]
       fix: start the nav's first item and end its last on the content's two edges
  WARN tap-size        button#lp-rej  "Reject all"
       a 101x40px tap target (and 1 more like it on this screen): under the 44px a phone needs  [390-06-tap-size.jpg]
       fix: make every link and control outside running text 44px tall on a phone: display: inline-flex; align-items: center; min-height: 44px (a footer list then needs no gap), a 44px small button, or a transparent ::before laid past the box
  WARN tap-size        button#lp-acc  "Accept all"
       a 106x40px tap target: under the 44px a phone needs  [390-07-tap-size.jpg]
       fix: make every link and control outside running text 44px tall on a phone: display: inline-flex; align-items: center; min-height: 44px (a footer list then needs no gap), a 44px small button, or a transparent ::before laid past the box
  WARN no-visual       section#location  "ENCUÉNTRANOS"
       pictures, effects and mocks cover 23% of this section; a feature section needs a visual (about 25% or more)  [390-42-no-visual.jpg]
       fix: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits
  WARN card-visual     main#main-content > section.bg-dia-paper.px-4 > ul.container-site.grid  "USADAS desde $65 Montaje y balanceo incl"
       3 cards hold only text: no picture, icon, UI fragment or effect in any of them  [390-14-card-visual.jpg]
       fix: give the cards a visual: an inset panel with a UI fragment, a photograph or real icons
  WARN button-styles   section#services > div.container-site > div.flex.flex-wrap > a.pill-ghost  "Todos los servicios"
       on the phone 4 buttons run the full width of their column, but 2 keep their own width, like "Todos los servicios" is 189px of 358px: one action in two sizes  [390-17-button-styles.jpg]
       fix: give every button the same width rule on the phone: all full width, or all at their own width
  WARN same-action     div.container-site.grid > div:nth-of-type(1) > div.grid.grid-cols-2 > a.pill-call.col-span-2  "Llamar Ahora (561) 429-4041"
       the first screen shows 2 actions twice, in the nav and in the hero ("Llamar Ahora (561) 429-4041", "WhatsApp")  [390-08-same-action.jpg]
       fix: one action twice at most: the main one in the nav and the hero; give the hero's second button its own job or drop the nav's
  WARN heading-scale   div.transition.duration-700 > a.card-dia.group > span.flex.flex-1 > h3.display.text-dia-ink  "LLANTAS USADAS"
       the h3s (28px) are only 1.29x smaller than the h2s (36px): one level a clear step (1.3x or more) below the other  [390-21-heading-scale.jpg]
       fix: size headings by level: the h1 largest, one size per level, each level below the one above
  WARN section-gaps    section#top / main#main-content > section.bg-dia-paper.px-4
       48px between these sections, -53% against the median 102px  [390-15-section-gaps.jpg]
       fix: use one gap between sections (all within 25% of each other)
  WARN photo-set       div.container-site > div.grid.gap-3 > figure.overflow-hidden.rounded-card:nth-of-type(4) > img.h-auto.w-full  "used-tires-stacked-inside-shop-west-palm"
       11 photographs in more than one look: lightness from 0.31 to 0.87; warm and cool photographs mixed (b* -7 to +9); the odd one out is used-tires-stacked-inside-shop-west-palm-beach-los-paisas-18  [390-29-photo-set.jpg]
       fix: grade the photographs to one look (light, colour, warmth), or replace the odd one out
  WARN link-styles     section#top > div.container-site.grid > div:nth-of-type(1) > a.inline-flex.items-center  "4.4 Google · 304 reseñas"
       text links in 3 looks: no line, regular (1, like "4.4 Google · 304 res"); underline, bold (12, like "llantas usadas en We"); no line, bold (3, like "@lospaisaswpb")  [390-09-link-styles.jpg]
       fix: give text links one look wherever they sit: one underline, one weight
  WARN label-centre    div.grid.gap-4 > div.card-price.flex > div.grid.grid-cols-2 > a.pill-ghost.px-4  "Cómo Llegar"
       its label sits 41px off-centre (18px of room at the left, 59px at the right)  [390-43-label-centre.jpg]
       fix: centre the label in its button, or fill the empty side with an icon
  WARN orphan          div.grid.gap-4 > div.card-price.flex > div.border-t.pt-4:nth-of-type(2) > p.mt-1.text-lg  "7 días a la semana · 8:00 AM – 7:00 PM"
       its last line holds only "PM"  [390-44-orphan.jpg]
       fix: rebalance the text (text-wrap: pretty, or a shorter line) so the last line holds more than one short word
  WARN fade-cut        div > figure.card-dia.flex > figcaption.mt-4.border-t > span.mt-1.block  "Reseña de Google · sep 2026"
       2 lines of figure.card-dia.flex fade out under its edge ("Reseña de Google · sep", "Reseña de Google"): drawn at a fraction of #4a4a4a on #ffffff, half-erased  [390-34-fade-cut.jpg]
       fix: fit the mock's rows inside its panel (fewer rows, a taller panel), or end the fade below the last whole row: no row half-erased
  WARN fade-cut        li:nth-of-type(3) > figure.card-dia.flex > figcaption.mt-4.border-t > span.mt-1.block  "Reseña de Google · dic 2025"
       a line of figure.card-dia.flex fades out under its edge ("Reseña de Google · dic"): drawn at a fraction of #4a4a4a on #ffffff, half-erased  [390-37-fade-cut.jpg]
       fix: fit the mock's rows inside its panel (fewer rows, a taller panel), or end the fade below the last whole row: no row half-erased
  WARN photo-repeat    div.container-site > div.grid.gap-3 > figure.overflow-hidden.rounded-card:nth-of-type(4) > img.h-auto.w-full  "used-tires-stacked-inside-shop-west-palm"
       the photograph used-tires-stacked-inside-shop-west-palm-beach-los is shown 2 times on the page: a picture the visitor has already seen  [390-30-photo-repeat.jpg]
       fix: show each photograph once: a different picture of what this section names, or none
  WARN photo-repeat    div.container-site > div.grid.gap-3 > figure.overflow-hidden.rounded-card:nth-of-type(2) > img.h-auto.w-full  "new-tires-rack-west-palm-beach-los-paisa"
       the photograph new-tires-rack-west-palm-beach-los-paisas.webp is shown 2 times on the page: a picture the visitor has already seen  [390-31-photo-repeat.jpg]
       fix: show each photograph once: a different picture of what this section names, or none
  WARN photo-repeat    div.container-site > div.grid.gap-3 > figure.overflow-hidden.rounded-card:nth-of-type(5) > img.h-auto.w-full  "wheel-alignment-rack-bay-west-palm-beach"
       the photograph wheel-alignment-rack-bay-west-palm-beach-los-paisa is shown 2 times on the page: a picture the visitor has already seen  [390-35-photo-repeat.jpg]
       fix: show each photograph once: a different picture of what this section names, or none

first screen at 1280, 1152, 1024, 896, 768  1 FAIL  0 WARN
  FAIL hero-fill       [768] main#main-content > section.bg-dia-paper.px-4  "USADAS desde $65 Montaje y balanceo incl"
       the next section shows on the first screen: it starts at 903px on a 1024px screen (the hero ends at 903px)  [sweep-768-01-hero-fill.jpg]
       fix: let the hero fill the first screen alone (min-height: 100svh, less above it): nothing of the next section on load

the page at 320x640, walked for what runs past the screen's edge  0 FAIL
  WARN tap-size        [320] button#lp-rej  "Reject all"
       a 123x40px tap target (and 1 more like it on this screen): under the 44px a phone needs  [narrow-320-01-tap-size.jpg]
       fix: make every link and control outside running text 44px tall on a phone: display: inline-flex; align-items: center; min-height: 44px (a footer list then needs no gap), a 44px small button, or a transparent ::before laid past the box
  WARN tap-size        [320] button#lp-acc  "Accept all"
       a 248x40px tap target: under the 44px a phone needs  [narrow-320-02-tap-size.jpg]
       fix: make every link and control outside running text 44px tall on a phone: display: inline-flex; align-items: center; min-height: 44px (a footer list then needs no gap), a 44px small button, or a transparent ::before laid past the box

checks
  PASS assets                 PASS shader-lint            PASS gl-fallback            
  PASS empty-visual           FAIL hero-fill              FAIL flush                  
  PASS placeholder            PASS sample-label           PASS caption                
  PASS credit-wall            FAIL nav                    FAIL nav-covers             
  FAIL spill                  PASS off-viewport           PASS fold-card              
  SKIP hover-spill            PASS overlap-text           FAIL collide                
  WARN tap-size               PASS row-gap                WARN cut-text               
  PASS fold-cut               PASS marquee                SKIP scroll-linked          
  FAIL scroll-reveal          PASS pinned                 SKIP loop-pause             
  SKIP reduced-motion         PASS hidden-content         PASS webgl                  
  FAIL no-visual              FAIL text-only              FAIL card-visual            
  SKIP hidden-visual          FAIL card-family            FAIL card-layout            
  PASS nesting                PASS effect-repeat          PASS ui-fit                 
  PASS ui-centre              PASS dark-ground            FAIL button-styles          
  PASS button-shape           WARN same-action            PASS button-picture         
  PASS cta                    PASS pricing-tiers          PASS copy-headline          
  PASS copy-fact              FAIL copy-headings          WARN copy-buttons           
  FAIL copy-actions           FAIL heading-scale          PASS stagger                
  PASS top-stagger            FAIL off-grid               PASS col-edge               
  PASS right-edge             PASS centre-axis            FAIL tilt                   
  PASS contrast               PASS text-contrast          PASS body-size              
  PASS busy-ground            WARN section-gaps           PASS proximity              
  FAIL hole                   PASS links                  SKIP forms                  
  PASS photo-upscale          WARN photo-set              PASS photo-credit           
  WARN nav-family             PASS nav-labels             WARN link-styles            
  PASS heading-align          WARN label-centre           PASS fake-button            
  WARN stranded-action        WARN orphan                 PASS unit-break             
  PASS tab-wrap               PASS effects-fit            WARN fade-cut               
  PASS photo-weight           WARN copy-length            PASS nav-current            
  PASS progress-bar           WARN photo-repeat           PASS button-contrast        
  PASS photo-print            PASS grounds                WARN split-align            
  PASS fact-agree             PASS fold-action            PASS action-count           
  WARN one-screen             SKIP hover                  SKIP hover-move             
  PASS product-shown          PASS same-object            PASS font-load              
  PASS visual-caption         PASS visual-empty           PASS effect-kind            
  PASS hero-enter             WARN moment-none            SKIP street-number          
  SKIP postcode               SKIP coordinates            SKIP company-number         
  SKIP phone-number           FAIL hero-screen            FAIL section-height         
  PASS section-air            FAIL one-section            FAIL one-heading            
  FAIL container-edges        PASS row-lines              FAIL split-pair             
  PASS motion-layer           PASS count-text             PASS loop-cycle             
  FAIL section-tile           PASS empty-area             PASS a11y-name              
  PASS img-alt                PASS field-label            PASS heading-order          
  PASS tabindex               PASS focus-ring             FAIL focus-visible          
  FAIL focus-hidden           PASS skip-link              PASS menu-toggle            
  PASS lang                   PASS page-meta              PASS share-meta             
  PASS action-repeat          FAIL map-link               PASS open-now               
  PASS assumed                PASS run-on                 PASS form-fields            
  PASS form-send              

total  91 FAIL  50 WARN  (crops and report.json in /tmp/taste-skill-consistency/localhost-3921)
