import { BUSINESS, USED_TIRE_PRICE_FROM } from "@/lib/constants";
import type { Locale } from "@/lib/routes";
export type { Locale };
import { pl } from "@/lib/i18n-pl";

export const translations = {
  en: {
    meta: {
      title: "Tire Shop West Palm Beach – Cheap Used Tires from $65 | Los Paisas",
      description:
        "Tire shop in West Palm Beach with cheap used tires from $65 and new from $120, mounting and balancing included. Open 7 days, Sunday too, at 1114 S Military Trl.",
      keywords: [
        "tire shop West Palm Beach",
        "used tires Military Trl",
        "tire shop near me West Palm Beach",
        "wheel alignment West Palm Beach",
        "tire balancing West Palm Beach",
        "tire repair Sunday West Palm Beach",
        "mobile tire service West Palm Beach",
        "Los Paisas Tires Shop",
        "llantas West Palm Beach",
        "alineación Military Trl",
      ],
    },
    nav: {
      services: "Services",
      whyUs: "Why Us",
      catalog: "Catalog",
      gallery: "Gallery",
      location: "Location",
      contact: "Contact",
      blog: "Blog",
      faq: "FAQ",
      call: "Call",
      whatsapp: "WhatsApp",
      home: "Home",
    },
    /* "Taller de Día" sketch copy: docs-szkic/copy.md, pasted 1:1. Used price comes from USED_TIRE_PRICE_FROM. */
    design: {
      priceStrip: [
        { label: "Used", from: "from", price: `$${USED_TIRE_PRICE_FROM}`, text: "Mounting and balancing included. We inspect every tire before mounting it." },
        { label: "New Cosmo", from: "from", price: "$120", text: "Catalog sizes R15–R18, with mounting and balancing. If we don't have your size, we order it." },
        { label: "Alignment", from: "", price: "Free", text: "Buy 4 new tires and the alignment is on us." },
      ],
      steps: {
        title: "How it works",
        items: [
          { title: "Walk in, no appointment", text: "We're at 1114 S Military Trl, open 8 to 7 every day." },
          { title: "Tell us your size", text: "We explain the work and the price before we start." },
          { title: "Mounted and balanced", text: "Your tire leaves mounted and balanced, no hidden fees." },
        ],
      },
    },
    hero: {
      badge: "Open now · S Military Trl",
      titleLine1: "Tire Shop in West Palm Beach",
      titleLine2: "New & Used Tires, 7 Days a Week",
      tagline: `Used tires from $${USED_TIRE_PRICE_FROM}. Mounting and balancing included.`,
      subtitle:
        "Walk in, no appointment, tell us your size and roll out today. We speak English and Spanish. Open 7 days, Sunday too.",
      ctaCall: "Call Now",
      ctaWhatsApp: "WhatsApp",
      ctaDirections: "Directions",
      sundayHighlight: "Open Sunday",
      engagementHours: "Open today · 8 AM–7 PM",
      statsAria: "Shop highlights",
      statRatingLabel: "Google rating",
      statReviewsLabel: "Reviews",
      statOpenValue: "7",
      statOpenLabel: "Days open",
      statHoursValue: "8–7",
      statHoursLabel: "Daily hours",
      statMobileValue: "PBC",
      statMobileLabel: "Mobile area",
      floatingCall: "Call",
      floatingCallAria: "Call Los Paisas Tires Shop",
    },
    trust: {
      title: "Trusted on Military Trl",
      ratingLabel: "Google rating",
      reviewsLabel: "reviews",
      hoursLabel: "Open daily",
      hoursValue: "8 AM – 7 PM",
      areaLabel: "Service area",
      serving:
        "West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach & nearby",
      items: [
        { label: "Tire-Only Shop", detail: "No oil / brakes / A/C upsells" },
        { label: "Straight Talk", detail: "We explain before we work" },
        { label: "No Hidden Fees", detail: "Honest balancing" },
        { label: "Bilingual Team", detail: "English & Spanish" },
      ],
    },
    services: {
      title: "Our Services",
      subtitle: "Tire-only shop on Military Trl — clear work, no oil, brakes, or A/C.",
      teaser:
        "New tires, used tires, repair, alignment, balancing, install, mobile service, plus air and rim cleaning. Each main service has its own page.",
      all: "All services",
      view: "View service",
      items: [
        {
          title: "New Tires",
          description: "New Cosmo tires from $120, R15–R18. Catalog price includes alignment and balancing.",
        },
        {
          title: "Used Tires",
          description: "Checked used tires when a new set is more than you need.",
        },
        {
          title: "Wheel Alignment",
          description: "Precision alignment (geometría) for a straight, even ride.",
        },
        {
          title: "Tire Balancing",
          description: "Smooth ride. The work is agreed before we start — no hidden fees.",
        },
        {
          title: "Repair & Vulcanization",
          description: "Professional patch and vulcanization to get you rolling.",
        },
        {
          title: "Install Your Tires",
          description: "Brought your own? We mount and install with care.",
        },
        {
          title: "Mobile Across Palm Beach County",
          description: "Can't come in? We come to you across Palm Beach County.",
        },
      ],
    },
    whyUs: {
      title: "Why Choose Us",
      subtitle: "Local West Palm Beach tire shop — honest work on Military Trl.",
      points: [
        {
          title: "Honest Pricing",
          text: "Transparent balancing — no hidden fees. Straight talk you can trust.",
        },
        {
          title: "Open When You Need Us",
          text: "Seven days a week, 8 AM – 7 PM. Yes, we're open Sunday.",
        },
        {
          title: "Full Tire Focus",
          text: "New & used tires, alignment, balancing, repair, mobile — tires only.",
        },
        {
          title: "We Come to You",
          text: "Mobile across Palm Beach County from 1114 S Military Trl — WPB and nearby.",
        },
      ],
    },
    location: {
      title: "Find Us",
      subtitle:
        "Right on the Military Trl corridor — 1114 S Military Trl, West Palm Beach, FL 33415. Easy to reach from Greenacres, Palm Springs, Lake Worth Beach, and across Palm Beach County.",
      addressLabel: "Address",
      address: "1114 S Military Trl, West Palm Beach, FL 33415",
      hoursLabel: "Hours",
      hoursValue: "7 days a week · 8:00 AM – 7:00 PM",
      sundayNote: "Open Sunday — same hours as every other day.",
      phoneLabel: "Phone / WhatsApp",
      phone: "(561) 429-4041",
      pageLink: "Full location",
      hoursNap: "Mon–Sun 8:00 AM–7:00 PM",
      getDirections: "Get directions",
      directions: "Open in Google Maps",
      mapTitle: "Los Paisas Tires Shop map — S Military Trl, West Palm Beach",
      servingNote:
        "Mobile across Palm Beach County · West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach & nearby",
    },
    contact: {
      title: "Contact Us",
      subtitle:
        "Need tires now? Call first — or stop by on S Military Trl in West Palm Beach.",
      call: "Call (561) 429-4041",
      whatsapp: "WhatsApp",
      sms: "SMS",
      instagramShop: "Instagram · Shop",
      instagramTires: "Instagram · Tire sales",
      instagram: "Instagram",
      tiktok: "TikTok",
      facebook: "Facebook",
      googleMaps: "Google Maps",
      appleMaps: "Apple Maps",
      catalogue: "Catalogue",
      hours: "Open daily 8:00 AM – 7:00 PM · Military Trl, WPB",
      secondaryLabel: "More channels",
      pageLink: "Contact page",
    },
    promo: {
      sunday: "Flat tire Sunday open — Los Paisas Tires Shop on S Military Trl, West Palm Beach",
      trust: "Trusted tire shop on Military Trl, West Palm Beach — Los Paisas Tires Shop",
      balance: "Wheel balancing with no hidden fees — West Palm Beach tire shop on Military Trl",
    },

    keyFacts: {
      eyebrow: "Shop info",
      title: "About Los Paisas Tires Shop",
      aboutHeading: "Who we are",
      about:
        `Los Paisas Tires Shop is a tire-only shop at 1114 S Military Trl, West Palm Beach, FL 33415. Call (561) 429-4041. Hours are 8:00 AM–7:00 PM every day including Sunday. Services: new and used tires (new Cosmo tires from $120; mounting, balancing, and alignment included in the Cosmo catalog price), alignment, balancing with no hidden fees, tire repair and vulcanization, install of customer tires, and mobile service across Palm Beach County. Approximate times depend on how busy we are (full set with alignment about 2 hours; plug 15–20 minutes; balancing 15–20 minutes; alignment about 1 hour). Financing through Snap — fill out an online form, credit decision about 15 minutes. Cash, credit, debit, and NFC accepted. No hidden fees. Free alignment when you buy 4 new tires. New Cosmo tires; sizes we do not have can be ordered. Walk-ins welcome, no appointment needed. Air (tire inflation) and rim cleaning available. Google rating: ${BUSINESS.ratingValue} stars from ${BUSINESS.reviewCount} reviews. Bilingual English and Spanish team.`,
      blocks: [
        {
          question: "Is there a tire shop open Sunday in West Palm Beach?",
          answer:
            "Yes. Los Paisas Tires Shop at 1114 S Military Trl, West Palm Beach, FL 33415 is open seven days a week, including Sunday, from 8:00 AM to 7:00 PM. Call or WhatsApp (561) 429-4041 for tire repair, vulcanization, or a replacement.",
        },
        {
          question: "Where can I buy used tires near Military Trl?",
          answer:
            "Los Paisas Tires Shop sells new and used tires at 1114 S Military Trl, West Palm Beach, FL 33415. The shop also offers alignment, balancing with no hidden fees, repair, and customer-tire install for drivers along the Military Trl corridor.",
        },
        {
          question: "Do you offer mobile tire service in West Palm Beach?",
          answer:
            "Yes. Los Paisas Tires Shop provides mobile tire service across Palm Beach County from 1114 S Military Trl, covering West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach, and nearby Palm Beach County. Call (561) 429-4041 to schedule.",
        },
        {
          question: "What services does Los Paisas Tires Shop provide?",
          answer:
            "Los Paisas Tires Shop in West Palm Beach provides only tire services: new and used tires, wheel alignment, tire balancing with no hidden fees, tire repair and vulcanization, install of customer-owned tires, and mobile service across Palm Beach County. The shop does not offer oil changes, brakes, or A/C.",
        },
      ],
      servicesHeading: "What we offer",
      servicesBullets: [
        "New & used tires",
        "Wheel alignment (geometría)",
        "Tire balancing — no hidden fees",
        "Tire repair & vulcanization",
        "Install customer-owned tires",
        "Mobile tire service across Palm Beach County",
        "Air (tire inflation) and rim cleaning",
      ],
      napHeading: "Visit us",
      napLines: [
        "Los Paisas Tires Shop",
        "1114 S Military Trl, West Palm Beach, FL 33415",
        "(561) 429-4041",
        "Open 7 days · 8:00 AM – 7:00 PM (including Sunday)",
      ],
      linksLabel: "Quick links",
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle:
        "Common questions from drivers in West Palm Beach.",
      items: [
        {
          question: "Where is Los Paisas Tires Shop located?",
          answer:
            "Los Paisas Tires Shop is at 1114 S Military Trl, West Palm Beach, FL 33415. Drivers from Greenacres, Palm Springs, Lake Worth Beach, and Palm Beach County can reach the shop easily on the Military Trl corridor. Call (561) 429-4041.",
        },
        {
          question: "Where can I get the cheapest tires near me in West Palm Beach?",
          answer:
            "At Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415. Used tires start from $65 and new Cosmo tires from $120, with mounting and balancing included and no hidden fees. Open 7 days, 8:00 AM–7:00 PM, including Sunday.",
        },
        {
          question: "Is Los Paisas Tires Shop open on Sunday in West Palm Beach?",
          answer:
            "Yes. Los Paisas Tires Shop is open seven days a week, including Sunday, from 8:00 AM to 7:00 PM at 1114 S Military Trl, West Palm Beach. Call or WhatsApp (561) 429-4041 for same-day tire help.",
        },
        {
          question: "Do you sell used tires near Military Trl in West Palm Beach?",
          answer:
            "Yes. Los Paisas Tires Shop sells new and used tires at 1114 S Military Trl, West Palm Beach, FL 33415, plus alignment, balancing with no hidden fees, repair and vulcanization, and install of customer-owned tires.",
        },
        {
          question: "Do you offer mobile tire service in West Palm Beach?",
          answer:
            "Yes. Los Paisas Tires Shop offers mobile tire service across Palm Beach County from the shop on S Military Trl, covering West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach, and nearby cities. Call (561) 429-4041 to ask about mobile help.",
        },
        {
          question: "What are your hours every day of the week?",
          answer:
            "Los Paisas Tires Shop hours are 8:00 AM – 7:00 PM every day, Monday through Sunday, at 1114 S Military Trl, West Palm Beach, FL 33415.",
        },
        {
          question: "Do you do oil changes, brakes, or A/C?",
          answer:
            "No. Los Paisas Tires Shop specializes in tires only: new and used tires, alignment, balancing, repair and vulcanization, customer tire install, and mobile service across Palm Beach County. The shop does not offer oil changes, brakes, or A/C.",
        },
        {
          question: "Is the team bilingual English and Spanish?",
          answer:
            "Yes. The Los Paisas Tires Shop team in West Palm Beach serves customers in English and Spanish. Call (561) 429-4041 or visit 1114 S Military Trl for tire help in either language.",
        },
        {
          question: "Can you install tires I already bought?",
          answer:
            "Yes. Los Paisas Tires Shop at 1114 S Military Trl, West Palm Beach installs customer-owned tires with care, and can balance them with transparent pricing and no hidden fees. When you bring more than 2 tires, you get $25 off the alignment. Call (561) 429-4041.",
        },
        {
          question: "What is the Google rating for Los Paisas Tires Shop?",
          answer:
            `Los Paisas Tires Shop in West Palm Beach has a ${BUSINESS.ratingValue}-star Google rating based on ${BUSINESS.reviewCount} reviews. The shop is at 1114 S Military Trl; phone (561) 429-4041.`,
        },
        {
          question: "How do I get directions to the tire shop on S Military Trl?",
          answer:
            "Navigate to Los Paisas Tires Shop at 1114 S Military Trl, West Palm Beach, FL 33415, or open the Google Maps short link for the shop. Call (561) 429-4041 if you need help finding the location.",
        },
        {
          question: "Do you offer tire financing?",
          answer:
            "Yes. Los Paisas Tires Shop offers financing through Snap. You fill out an online form, and the credit decision usually takes about 15 minutes. Ask at the counter at 1114 S Military Trl, West Palm Beach, or call (561) 429-4041.",
        },
        {
          question: "How long does a typical tire change take?",
          answer:
            "Times are approximate and depend on how busy the shop is. A full set of tires with alignment usually takes about 2 hours; a plug or puncture repair about 15–20 minutes; balancing about 15–20 minutes; alignment alone about 1 hour. Call (561) 429-4041 if you want to check before you come.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "Los Paisas Tires Shop accepts cash, credit card, debit card, and NFC (contactless) at 1114 S Military Trl, West Palm Beach. Financing through Snap is also available.",
        },
        {
          question: "What is included when I buy a tire?",
          answer:
            "When you buy a tire from Los Paisas Tires Shop, mounting and balancing are included in the price — no extra fees. For new Cosmo catalog tires, the listed price also includes alignment. Buy 4 new tires and alignment is free. Call (561) 429-4041 for your size.",
        },

        {
          question: "What warranty do you give on tires and repairs?",
          answer:
            "New tires from Los Paisas Tires Shop come with a warranty of 4 months or 4,000 miles, whichever comes first. Used tires are sold without a warranty. Tire repairs are same-day service when we can save the tire — that is how quickly we work, not a separate warranty. Call (561) 429-4041 with questions.",
        },
        {
          question: "Do you offer free alignment?",
          answer:
            "Yes. When you buy 4 new tires at Los Paisas Tires Shop, alignment is free. Cosmo catalog tires also include alignment in the listed price. Call (561) 429-4041 for your size.",
        },
        {
          question: "Are there extra or hidden fees?",
          answer:
            "No. There are no extra fees and no hidden fees at Los Paisas Tires Shop. Balancing and other work is quoted before we start. Call (561) 429-4041.",
        },
        {
          question: "Can you order a tire size you do not have in stock?",
          answer:
            "Yes. New Cosmo tires start at $120 including mounting and balancing (R15–R18 catalog sizes; catalog price includes alignment). If we do not have your size in stock, we can order it. Call (561) 429-4041.",
        },
        {
          question: "Do you offer air and rim cleaning?",
          answer:
            "Yes. Los Paisas Tires Shop offers tire air (inflation) and rim cleaning at 1114 S Military Trl, West Palm Beach, in addition to our tire services. Call (561) 429-4041.",
        },
        {
          question: "Do I need an appointment?",
          answer:
            "No. Walk-ins are welcome every day, 8:00 AM to 7:00 PM, at 1114 S Military Trl, West Palm Beach. No appointment needed. Call (561) 429-4041 if you want to check before you come.",
        },
      ],
    },
    seoArea: {
      eyebrow: "Service area",
      title: "Serving West Palm Beach & Military Trl",
      paragraphs: [
        "Los Paisas Tires Shop is on the S Military Trl corridor at 1114 S Military Trl — an easy stop for drivers from West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach, and Palm Beach County.",
        "Need used tires, a Sunday flat fix, honest balancing, alignment, vulcanization, or install for tires you already bought? We stay focused on tires — no oil change, brakes, or A/C upsells.",
        "Open 7 days, 8 AM–7 PM. Mobile across Palm Beach County if you need tires near you. Call or WhatsApp (561) 429-4041, or follow @tireshop_lospaisas on Instagram for updates.",
      ],
    },
    blog: {
      title: "Tire Tips & Local Guides",
      subtitle:
        "Practical articles for West Palm Beach and Palm Beach County drivers — from used tires to Sunday flats.",
      readMore: "Read article",
      backToBlog: "Back to blog",
      backHome: "Back to home",
      localeBadge: "EN",
      empty: "No posts yet.",
      lastUpdated: "Last updated",
    },
    a11y: {
      skipToContent: "Skip to content",
      menu: "Menu",
      primaryNav: "Primary",
      mobileNav: "Mobile",
      language: "Language",
      breadcrumb: "Breadcrumb",
      instagram: "Instagram",
      facebook: "Facebook",
      tiktok: "TikTok",
      whatsapp: "WhatsApp",
      call: "Call Los Paisas Tires Shop",
    },
    footer: {
      tagline:
        "New & used tires · Alignment · Balancing · Repair · Mobile — S Military Trl, West Palm Beach",
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      napName: "Los Paisas Tires Shop",
      napAddress: "1114 S Military Trl, West Palm Beach, FL 33415",
      napPhone: "(561) 429-4041",
    },
  },
  es: {
    meta: {
      title: "Llantera en West Palm Beach: llantas baratas desde $65",
      description:
        "Llantera en West Palm Beach con llantas baratas: usadas desde $65, nuevas desde $120, montaje y balanceo incluidos. Abierto 7 días, también domingo.",
      keywords: [
        "llantera West Palm Beach",
        "llantas West Palm Beach",
        "tienda de llantas cerca de mí West Palm Beach",
        "llantas usadas Military Trl",
        "alineación Military Trl",
        "balanceo West Palm Beach",
        "reparación de llantas domingo West Palm Beach",
        "servicio móvil de llantas West Palm Beach",
        "Los Paisas Tires Shop",
        "tire shop West Palm Beach",
        "used tires Military Trl",
      ],
    },
    nav: {
      services: "Servicios",
      whyUs: "Por Qué Nosotros",
      catalog: "Catálogo",
      gallery: "Galería",
      location: "Ubicación",
      contact: "Contacto",
      blog: "Blog",
      faq: "FAQ",
      call: "Llamar",
      whatsapp: "WhatsApp",
      home: "Inicio",
    },
    /* "Taller de Día" sketch copy: docs-szkic/copy.md, pasted 1:1. Used price comes from USED_TIRE_PRICE_FROM. */
    design: {
      priceStrip: [
        { label: "Usadas", from: "desde", price: `$${USED_TIRE_PRICE_FROM}`, text: "Montaje y balanceo incluidos. Revisamos cada llanta antes de montarla." },
        { label: "Nuevas Cosmo", from: "desde", price: "$120", text: "Medidas de catálogo R15–R18, con montaje y balanceo. Si no tenemos tu medida, la pedimos." },
        { label: "Alineación", from: "", price: "Gratis", text: "Al comprar 4 llantas nuevas, la alineación va por nuestra cuenta." },
      ],
      steps: {
        title: "Así de fácil",
        items: [
          { title: "Llega sin cita", text: "Estamos en 1114 S Military Trl, abiertos de 8 a 7 todos los días." },
          { title: "Dinos tu medida", text: "Te explicamos el trabajo y el precio antes de empezar." },
          { title: "Montaje y balanceo", text: "Tu llanta sale montada y balanceada, sin cargos ocultos." },
        ],
      },
    },
    hero: {
      badge: "Abierto · S Military Trl",
      titleLine1: "Llantas usadas y nuevas",
      titleLine2: "en West Palm Beach",
      tagline: `Llantas usadas desde $${USED_TIRE_PRICE_FROM}. Montaje y balanceo incluidos.`,
      subtitle:
        "Entra sin cita, dinos tu medida y sales rodando hoy. Hablamos español e inglés. Abierto los 7 días, también domingo.",
      ctaCall: "Llamar Ahora",
      ctaWhatsApp: "WhatsApp",
      ctaDirections: "Cómo Llegar",
      sundayHighlight: "Abierto Domingo",
      engagementHours: "Abierto hoy · 8 AM–7 PM",
      statsAria: "Datos del taller",
      statRatingLabel: "Google",
      statReviewsLabel: "Reseñas",
      statOpenValue: "7",
      statOpenLabel: "Días abierto",
      statHoursValue: "8–7",
      statHoursLabel: "Horario diario",
      statMobileValue: "PBC",
      statMobileLabel: "Área móvil",
      floatingCall: "Llamar",
      floatingCallAria: "Llamar a Los Paisas Tires Shop",
    },
    trust: {
      title: "Confianza en Military Trl",
      ratingLabel: "Calificación en Google",
      reviewsLabel: "reseñas",
      hoursLabel: "Abierto diario",
      hoursValue: "8 AM – 7 PM",
      areaLabel: "Área de servicio",
      serving:
        "West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach y cercanías",
      items: [
        { label: "Solo Llantas", detail: "Sin aceite / frenos / A/C" },
        { label: "Habla Clara", detail: "Explicamos antes de trabajar" },
        { label: "Sin Cargos Ocultos", detail: "Balanceo honesto" },
        { label: "Equipo Bilingüe", detail: "Inglés y español" },
      ],
    },
    services: {
      title: "Nuestros Servicios",
      subtitle: "Solo llantas en Military Trl — trabajo claro, sin aceite, frenos ni A/C.",
      teaser:
        "Llantas nuevas, usadas, reparación, alineación, balanceo, instalación, servicio móvil, más aire y limpieza de rines. Cada servicio principal tiene su página.",
      all: "Todos los servicios",
      view: "Ver servicio",
      items: [
        {
          title: "Llantas nuevas",
          description: "Llantas nuevas Cosmo desde $120, R15–R18. Precio incluye alineación y balanceo.",
        },
        {
          title: "Llantas usadas",
          description: "Usadas revisadas cuando un juego nuevo es más de lo que necesitas.",
        },
        {
          title: "Alineación / geometría",
          description: "Alineación de precisión para un manejo derecho y uniforme.",
        },
        {
          title: "Balanceo",
          description: "Manejo suave. El trabajo se acuerda antes de empezar — sin cargos ocultos.",
        },
        {
          title: "Reparación y vulcanización",
          description: "Parche y vulcanización profesional para que vuelvas a rodar.",
        },
        {
          title: "Instalamos tus llantas",
          description: "¿Trajiste las tuyas? Las montamos e instalamos con cuidado.",
        },
        {
          title: "Domicilio en Palm Beach County",
          description: "¿No puedes venir? Vamos a ti en Palm Beach County.",
        },
      ],
    },
    whyUs: {
      title: "Por Qué Elegirnos",
      subtitle: "Taller local en West Palm Beach — trabajo honesto en Military Trl.",
      points: [
        {
          title: "Precios Honestos",
          text: "Balanceo transparente — sin cargos ocultos. Habla clara y directa.",
        },
        {
          title: "Abiertos Cuando Nos Necesitas",
          text: "Siete días, 8 AM – 7 PM. Sí, abrimos el domingo.",
        },
        {
          title: "Enfocados en Llantas",
          text: "Nuevas y usadas, alineación, balanceo, reparación, domicilio — solo llantas.",
        },
        {
          title: "Vamos a Ti",
          text: "Domicilio en Palm Beach County, desde 1114 S Military Trl — WPB y cercanías.",
        },
      ],
    },
    location: {
      title: "Encuéntranos",
      subtitle:
        "En el corredor de Military Trl — 1114 S Military Trl, West Palm Beach, FL 33415. Fácil de llegar desde Greenacres, Palm Springs, Lake Worth Beach y todo Palm Beach County.",
      addressLabel: "Dirección",
      address: "1114 S Military Trl, West Palm Beach, FL 33415",
      hoursLabel: "Horario",
      hoursValue: "7 días a la semana · 8:00 AM – 7:00 PM",
      sundayNote: "Abierto el domingo — el mismo horario todos los días.",
      phoneLabel: "Teléfono / WhatsApp",
      phone: "(561) 429-4041",
      pageLink: "Ver ubicación",
      hoursNap: "Lun–dom 8:00 AM–7:00 PM",
      getDirections: "Cómo llegar",
      directions: "Abrir en Google Maps",
      mapTitle: "Mapa de Los Paisas Tires Shop — S Military Trl, West Palm Beach",
      servingNote:
        "Domicilio en Palm Beach County · West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach y cercanías",
    },
    contact: {
      title: "Contáctanos",
      subtitle:
        "¿Necesitas llantas ahora? Llama primero — o visítanos en S Military Trl en West Palm Beach.",
      call: "Llamar (561) 429-4041",
      whatsapp: "WhatsApp",
      sms: "SMS",
      instagramShop: "Instagram · Taller",
      instagramTires: "Instagram · Venta de llantas",
      instagram: "Instagram",
      tiktok: "TikTok",
      facebook: "Facebook",
      googleMaps: "Google Maps",
      appleMaps: "Apple Maps",
      catalogue: "Catálogo",
      hours: "Abierto diario 8:00 AM – 7:00 PM · Military Trl, WPB",
      secondaryLabel: "Más canales",
      pageLink: "Ver contacto",
    },
    promo: {
      sunday: "Llanta ponchada el domingo — Los Paisas Tires Shop en S Military Trl, West Palm Beach",
      trust: "Tienda de llantas de confianza en Military Trl, West Palm Beach — Los Paisas Tires Shop",
      balance: "Balanceo sin cargos ocultos — Los Paisas Tires Shop en West Palm Beach, Military Trl",
    },

    keyFacts: {
      eyebrow: "Info del taller",
      title: "Sobre Los Paisas Tires Shop",
      aboutHeading: "Quiénes somos",
      about:
        `Los Paisas Tires Shop es un taller solo de llantas en 1114 S Military Trl, West Palm Beach, FL 33415. Teléfono (561) 429-4041. Horario: 8:00 AM–7:00 PM todos los días, incluyendo domingo. Servicios: llantas nuevas y usadas (llantas nuevas Cosmo desde $120; montaje, balanceo y alineación incluidos en el precio de catálogo Cosmo), alineación, balanceo sin cargos ocultos, reparación y vulcanización, instalación de llantas del cliente y domicilio en Palm Beach County. Los tiempos son aproximados y dependen de cuánta gente haya (juego completo con alineación unas 2 horas; plug 15–20 minutos; balanceo 15–20 minutos; alineación alrededor de 1 hora). Financiamiento a través de Snap: llenas un formulario en línea y la decisión de crédito llega en unos 15 minutos. Aceptamos efectivo, crédito, débito y NFC. Sin cargos ocultos. Alineación gratis al comprar 4 llantas nuevas. Llantas nuevas Cosmo; si no tenemos tu medida, la podemos pedir. Sin cita. Aire (inflado) y limpieza de rines disponibles. Calificación en Google: ${BUSINESS.ratingValue} estrellas con ${BUSINESS.reviewCount} reseñas. Equipo bilingüe inglés y español.`,
      blocks: [
        {
          question: "¿Hay una tienda de llantas abierta el domingo en West Palm Beach?",
          answer:
            "Sí. Los Paisas Tires Shop en 1114 S Military Trl, West Palm Beach, FL 33415 abre los siete días de la semana, incluyendo domingo, de 8:00 AM a 7:00 PM. Llama o WhatsApp (561) 429-4041 para reparación, vulcanización o reemplazo.",
        },
        {
          question: "¿Dónde comprar llantas usadas cerca de Military Trl?",
          answer:
            "Los Paisas Tires Shop vende llantas nuevas y usadas en 1114 S Military Trl, West Palm Beach, FL 33415. También ofrece alineación, balanceo sin cargos ocultos, reparación e instalación de llantas del cliente en el corredor de Military Trl.",
        },
        {
          question: "¿Ofrecen servicio de llantas a domicilio en West Palm Beach?",
          answer:
            "Sí. Los Paisas Tires Shop brinda servicio móvil en Palm Beach County, desde 1114 S Military Trl, cubriendo West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach y Palm Beach County. Llama al (561) 429-4041 para agendar.",
        },
        {
          question: "¿Qué servicios ofrece Los Paisas Tires Shop?",
          answer:
            "Los Paisas Tires Shop en West Palm Beach ofrece solo servicios de llantas: nuevas y usadas, alineación, balanceo sin cargos ocultos, reparación y vulcanización, instalación de llantas del cliente y domicilio en Palm Beach County. No ofrecen cambio de aceite, frenos ni A/C.",
        },
      ],
      servicesHeading: "Qué ofrecemos",
      servicesBullets: [
        "Llantas nuevas y usadas",
        "Alineación / geometría",
        "Balanceo — sin cargos ocultos",
        "Reparación y vulcanización",
        "Instalación de llantas del cliente",
        "Servicio a domicilio en Palm Beach County",
        "Aire (inflado) y limpieza de rines",
      ],
      napHeading: "Visítanos",
      napLines: [
        "Los Paisas Tires Shop",
        "1114 S Military Trl, West Palm Beach, FL 33415",
        "(561) 429-4041",
        "Abierto 7 días · 8:00 AM – 7:00 PM (incluyendo domingo)",
      ],
      linksLabel: "Enlaces rápidos",
    },
    faq: {
      title: "Preguntas frecuentes",
      subtitle:
        "Preguntas frecuentes de conductores en West Palm Beach.",
      items: [
        {
          question: "¿Dónde encuentro las llantas más baratas cerca de mí?",
          answer:
            "En Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415. Usadas desde $65 y Cosmo nuevas desde $120, con montaje y balanceo incluidos y sin cargos ocultos. Abierto los 7 días, de 8:00 AM a 7:00 PM, también el domingo.",
        },
        {
          question: "¿Dónde está Los Paisas Tires Shop?",
          answer:
            "Los Paisas Tires Shop está en 1114 S Military Trl, West Palm Beach, FL 33415. Conductores de Greenacres, Palm Springs, Lake Worth Beach y Palm Beach County llegan fácil por el corredor de Military Trl. Llama al (561) 429-4041.",
        },
        {
          question: "¿Los Paisas Tires Shop abre el domingo en West Palm Beach?",
          answer:
            "Sí. Los Paisas Tires Shop abre los siete días de la semana, incluyendo domingo, de 8:00 AM a 7:00 PM en 1114 S Military Trl, West Palm Beach. Llama o WhatsApp (561) 429-4041 para ayuda el mismo día.",
        },
        {
          question: "¿Venden llantas usadas cerca de Military Trl en West Palm Beach?",
          answer:
            "Sí. Los Paisas Tires Shop vende llantas nuevas y usadas en 1114 S Military Trl, West Palm Beach, FL 33415, más alineación, balanceo sin cargos ocultos, reparación y vulcanización, e instalación de llantas del cliente.",
        },
        {
          question: "¿Ofrecen servicio de llantas a domicilio en West Palm Beach?",
          answer:
            "Sí. Los Paisas Tires Shop ofrece servicio móvil en Palm Beach County en S Military Trl, cubriendo West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach y ciudades cercanas. Llama al (561) 429-4041.",
        },
        {
          question: "¿Cuál es el horario todos los días de la semana?",
          answer:
            "El horario de Los Paisas Tires Shop es de 8:00 AM a 7:00 PM todos los días, de lunes a domingo, en 1114 S Military Trl, West Palm Beach, FL 33415.",
        },
        {
          question: "¿Hacen cambio de aceite, frenos o A/C?",
          answer:
            "No. Los Paisas Tires Shop se especializa solo en llantas: nuevas y usadas, alineación, balanceo, reparación y vulcanización, instalación de llantas del cliente y domicilio en Palm Beach County. No ofrecen cambio de aceite, frenos ni A/C.",
        },
        {
          question: "¿El equipo habla inglés y español?",
          answer:
            "Sí. El equipo de Los Paisas Tires Shop en West Palm Beach atiende en inglés y español. Llama al (561) 429-4041 o visita 1114 S Military Trl para ayuda en cualquiera de los dos idiomas.",
        },
        {
          question: "¿Pueden instalar llantas que ya compré?",
          answer:
            "Sí. Los Paisas Tires Shop en 1114 S Military Trl, West Palm Beach instala llantas del cliente con cuidado y puede balancearlas con precios transparentes y sin cargos ocultos. Si traes más de 2 llantas, tienes $25 de descuento en la alineación. Llama al (561) 429-4041.",
        },
        {
          question: "¿Cuál es la calificación de Google de Los Paisas Tires Shop?",
          answer:
            `Los Paisas Tires Shop en West Palm Beach tiene ${BUSINESS.ratingValue} estrellas en Google según ${BUSINESS.reviewCount} reseñas. El taller está en 1114 S Military Trl; teléfono (561) 429-4041.`,
        },
        {
          question: "¿Cómo llego a la tienda de llantas en S Military Trl?",
          answer:
            "Dirígete a Los Paisas Tires Shop en 1114 S Military Trl, West Palm Beach, FL 33415, o abre el enlace corto de Google Maps del negocio. Llama al (561) 429-4041 si necesitas ayuda para ubicar el local.",
        },
        {
          question: "¿Ofrecen financiamiento para llantas?",
          answer:
            "Sí. Los Paisas Tires Shop ofrece financiamiento a través de Snap. Llenas un formulario en línea y la decisión de crédito suele llegar en unos 15 minutos. Pregunta en el mostrador en 1114 S Military Trl, West Palm Beach, o llama al (561) 429-4041.",
        },
        {
          question: "¿Cuánto tarda un cambio de llantas típico?",
          answer:
            "Los tiempos son aproximados y dependen de cuánta gente haya en el taller. Un juego completo con alineación suele tomar unas 2 horas; un plug o reparación de ponchadura unos 15–20 minutos; el balanceo unos 15–20 minutos; la alineación sola alrededor de 1 hora. Llama al (561) 429-4041 si quieres confirmar antes de venir.",
        },
        {
          question: "¿Qué formas de pago aceptan?",
          answer:
            "Los Paisas Tires Shop acepta efectivo, tarjeta de crédito, débito y pago con NFC (contactless) en 1114 S Military Trl, West Palm Beach. También hay financiamiento a través de Snap.",
        },
        {
          question: "¿Qué incluye el precio al comprar una llanta?",
          answer:
            "Cuando compras una llanta en Los Paisas Tires Shop, el precio incluye montaje y balanceo — sin cargos extras. En las llantas nuevas Cosmo del catálogo, el precio listado también incluye alineación. Al comprar 4 llantas nuevas, la alineación es gratis. Llama al (561) 429-4041 para tu medida.",
        },

        {
          question: "¿Qué garantía dan en llantas y reparaciones?",
          answer:
            "Las llantas nuevas de Los Paisas Tires Shop tienen garantía de 4 meses o 4,000 millas, lo que ocurra primero. Las llantas usadas se venden sin garantía. Las reparaciones de llantas son servicio el mismo día cuando se puede salvar la llanta — eso es la rapidez del trabajo, no una garantía aparte. Llama al (561) 429-4041.",
        },
        {
          question: "¿Ofrecen alineación gratis?",
          answer:
            "Sí. Al comprar 4 llantas nuevas en Los Paisas Tires Shop, la alineación es gratis. Las llantas Cosmo del catálogo también incluyen alineación en el precio listado. Llama al (561) 429-4041 para tu medida.",
        },
        {
          question: "¿Hay cargos extras u ocultos?",
          answer:
            "No. En Los Paisas Tires Shop no hay cargos extras ni cargos ocultos. El balanceo y el resto del trabajo se cotizan antes de empezar. Llama al (561) 429-4041.",
        },
        {
          question: "¿Pueden pedir una medida que no tienen en stock?",
          answer:
            "Sí. Las llantas nuevas Cosmo empiezan en $120 con montaje y balanceo incluidos (medidas de catálogo R15–R18; el precio de catálogo incluye alineación). Si no tenemos tu medida, la podemos pedir. Llama al (561) 429-4041.",
        },
        {
          question: "¿Ofrecen aire y limpieza de rines?",
          answer:
            "Sí. Los Paisas Tires Shop ofrece aire (inflado) y limpieza de rines en 1114 S Military Trl, West Palm Beach, además de los servicios de llantas. Llama al (561) 429-4041.",
        },
        {
          question: "¿Necesito cita?",
          answer:
            "No. Puedes llegar sin cita todos los días, de 8:00 AM a 7:00 PM, a 1114 S Military Trl, West Palm Beach. Llama al (561) 429-4041 si quieres confirmar antes de venir.",
        },
      ],
    },
    seoArea: {
      eyebrow: "Área de servicio",
      title: "Atendemos West Palm Beach y Military Trl",
      paragraphs: [
        "Los Paisas Tires Shop está en el corredor de S Military Trl en 1114 S Military Trl — fácil de llegar desde West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach y Palm Beach County.",
        "¿Necesitas llantas usadas, arreglo de ponchadura en domingo, balanceo honesto, alineación, vulcanización o instalar llantas que ya compraste? Nos enfocamos en llantas — sin cambio de aceite, frenos ni A/C.",
        "Abierto 7 días, 8 AM–7 PM. Domicilio en Palm Beach County si necesitas llantas cerca de ti. Llama o WhatsApp (561) 429-4041, o sigue @tireshop_lospaisas en Instagram.",
      ],
    },
    blog: {
      title: "Consejos de llantas y guías locales",
      subtitle:
        "Artículos prácticos para conductores de West Palm Beach y Palm Beach County — desde llantas usadas hasta ponchaduras en domingo.",
      readMore: "Leer artículo",
      backToBlog: "Volver al blog",
      backHome: "Volver al inicio",
      localeBadge: "ES",
      empty: "Aún no hay publicaciones.",
      lastUpdated: "Última actualización",
    },
    a11y: {
      skipToContent: "Saltar al contenido",
      menu: "Menú",
      primaryNav: "Principal",
      mobileNav: "Móvil",
      language: "Idioma",
      breadcrumb: "Ruta de navegación",
      instagram: "Instagram",
      facebook: "Facebook",
      tiktok: "TikTok",
      whatsapp: "WhatsApp",
      call: "Llamar a Los Paisas Tires Shop",
    },
    footer: {
      tagline:
        "Llantas nuevas y usadas · Alineación · Balanceo · Reparación · Domicilio — S Military Trl, West Palm Beach",
      rights: "Todos los derechos reservados.",
      privacy: "Política de privacidad",
      napName: "Los Paisas Tires Shop",
      napAddress: "1114 S Military Trl, West Palm Beach, FL 33415",
      napPhone: "(561) 429-4041",
    },
  },
} as const;

export type Dictionary = (typeof translations)["en"];

const ALL: Record<Locale, Dictionary> = { ...translations, pl } as unknown as Record<Locale, Dictionary>;

export function getDictionary(locale: Locale): Dictionary {
  return ALL[locale];
}

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { readonly [K in keyof T]: Widen<T[K]> };
/** Compile-time check that the Polish dictionary has the same shape as English. */
export type DictionaryShape = Widen<Dictionary>;
