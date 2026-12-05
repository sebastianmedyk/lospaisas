import { BUSINESS, USED_TIRE_PRICE_FROM } from "@/lib/constants";
import type { DictionaryShape } from "@/lib/i18n";

/** Polish UI dictionary. NAP (name, address, phone, hours) stays in US format. */
export const pl: DictionaryShape = {
  meta: {
    title: "Wulkanizacja West Palm Beach – tanie opony od $65 | Los Paisas",
    description:
      "Wulkanizacja i tanie opony w West Palm Beach: używane od $65, nowe od $120, montaż i wyważanie w cenie. 1114 S Military Trl, także w niedzielę, 8–19.",
    keywords: [
      "serwis opon West Palm Beach",
      "wulkanizacja West Palm Beach",
      "wulkanizacja w pobliżu West Palm Beach",
      "używane opony Military Trl",
      "ustawianie geometrii West Palm Beach",
      "wyważanie kół West Palm Beach",
      "mobilny serwis opon West Palm Beach",
      "Los Paisas Tires Shop",
    ],
  },
  nav: {
    services: "Usługi",
    whyUs: "Dlaczego my",
    catalog: "Katalog",
    gallery: "Galeria",
    location: "Lokalizacja",
    contact: "Kontakt",
    blog: "Blog",
    faq: "FAQ",
    call: "Zadzwoń",
    whatsapp: "WhatsApp",
    home: "Strona główna",
  },
  /* "Taller de Día" sketch copy: docs-szkic/copy.md, pasted 1:1. Used price comes from USED_TIRE_PRICE_FROM. */
  design: {
    priceStrip: [
      { label: "Używane", from: "od", price: `$${USED_TIRE_PRICE_FROM}`, text: "Montaż i wyważanie w cenie. Każdą oponę sprawdzamy przed montażem." },
      { label: "Nowe Cosmo", from: "od", price: "$120", text: "Rozmiary katalogowe R15–R18, z montażem i wyważaniem. Jeśli nie mamy Twojego rozmiaru, zamawiamy." },
      { label: "Geometria", from: "", price: "Gratis", text: "Przy zakupie 4 nowych opon geometria jest na nasz koszt." },
    ],
    steps: {
      title: "Jak to działa",
      items: [
        { title: "Wpadnij bez umówienia", text: "Jesteśmy pod 1114 S Military Trl, otwarci codziennie od 8 do 19." },
        { title: "Podaj rozmiar", text: "Wyjaśniamy pracę i cenę, zanim zaczniemy." },
        { title: "Montaż i wyważanie", text: "Opona wyjeżdża zamontowana i wyważona, bez ukrytych opłat." },
      ],
    },
  },
  hero: {
    badge: "Otwarte teraz · S Military Trl",
    titleLine1: "Serwis opon w West Palm Beach",
    titleLine2: "Nowe i używane opony, 7 dni w tygodniu",
    tagline: `Opony używane od $${USED_TIRE_PRICE_FROM}. Montaż i wyważanie w cenie.`,
    subtitle:
      "Wpadnij bez umówienia, podaj rozmiar i wyjedź jeszcze dziś. Mówimy po hiszpańsku i angielsku. Otwarte 7 dni w tygodniu, także w niedzielę.",
    ctaCall: "Zadzwoń",
    ctaWhatsApp: "WhatsApp",
    ctaDirections: "Dojazd",
    sundayHighlight: "Otwarte w niedzielę",
    engagementHours: "Dziś otwarte · 8 AM–7 PM",
    statsAria: "Najważniejsze informacje",
    statRatingLabel: "Ocena w Google",
    statReviewsLabel: "Opinie",
    statOpenValue: "7",
    statOpenLabel: "Dni w tygodniu",
    statHoursValue: "8–7",
    statHoursLabel: "Godziny",
    statMobileValue: "PBC",
    statMobileLabel: "Obszar mobilny",
    floatingCall: "Zadzwoń",
    floatingCallAria: "Zadzwoń do Los Paisas Tires Shop",
  },
  trust: {
    title: "Zaufany warsztat przy Military Trl",
    ratingLabel: "Ocena w Google",
    reviewsLabel: "opinii",
    hoursLabel: "Otwarte codziennie",
    hoursValue: "8 AM – 7 PM",
    areaLabel: "Obszar działania",
    serving: "West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach i okolice",
    items: [
      { label: "Tylko opony", detail: "Bez dosprzedaży oleju, hamulców czy klimy" },
      { label: "Jasne zasady", detail: "Najpierw tłumaczymy, potem pracujemy" },
      { label: "Bez ukrytych opłat", detail: "Uczciwe wyważanie" },
      { label: "Dwujęzyczny zespół", detail: "Angielski i hiszpański" },
    ],
  },
  services: {
    title: "Nasze usługi",
    subtitle: "Warsztat tylko od opon przy Military Trl — konkretna robota, bez oleju, hamulców i klimatyzacji.",
    teaser:
      "Nowe opony, używane opony, naprawa, geometria, wyważanie, montaż, serwis mobilny, a także pompowanie powietrza i czyszczenie felg. Każda główna usługa ma swoją stronę.",
    all: "Wszystkie usługi",
    view: "Zobacz usługę",
    items: [
      { title: "Nowe opony", description: "Nowe opony Cosmo od $120, R15–R18. Cena z katalogu obejmuje geometrię i wyważanie." },
      { title: "Używane opony", description: "Sprawdzone używane opony, gdy nowy komplet to więcej, niż potrzebujesz." },
      { title: "Ustawianie geometrii", description: "Precyzyjna geometria kół, żeby auto jechało prosto, a opony zużywały się równo." },
      { title: "Wyważanie kół", description: "Płynna jazda. Zakres pracy ustalamy przed startem — bez ukrytych opłat." },
      { title: "Naprawa i wulkanizacja", description: "Fachowa łatka i wulkanizacja, żebyś szybko wrócił na drogę." },
      { title: "Montaż Twoich opon", description: "Masz własne opony? Zamontujemy je starannie." },
      { title: "Dojazd w Palm Beach County", description: "Nie możesz przyjechać? Dojedziemy do Ciebie w Palm Beach County." },
    ],
  },
  whyUs: {
    title: "Dlaczego my",
    subtitle: "Lokalny serwis opon w West Palm Beach — uczciwa praca przy Military Trl.",
    points: [
      { title: "Uczciwe ceny", text: "Przejrzyste wyważanie — bez ukrytych opłat. Mówimy wprost." },
      { title: "Otwarte, kiedy nas potrzebujesz", text: "Siedem dni w tygodniu, 8 AM – 7 PM. Tak, również w niedzielę." },
      { title: "Tylko opony", text: "Nowe i używane opony, geometria, wyważanie, naprawa, dojazd — wyłącznie opony." },
      { title: "Przyjedziemy do Ciebie", text: "Dojazd w Palm Beach County — warsztat przy 1114 S Military Trl — West Palm Beach i okolice." },
    ],
  },
  location: {
    title: "Jak do nas trafić",
    subtitle:
      "Tuż przy Military Trl — 1114 S Military Trl, West Palm Beach, FL 33415. Łatwy dojazd z Greenacres, Palm Springs, Lake Worth Beach i całego Palm Beach County.",
    addressLabel: "Adres",
    address: "1114 S Military Trl, West Palm Beach, FL 33415",
    hoursLabel: "Godziny",
    hoursValue: "7 dni w tygodniu · 8:00 AM – 7:00 PM",
    sundayNote: "W niedzielę otwarte w tych samych godzinach co w inne dni.",
    phoneLabel: "Telefon / WhatsApp",
    phone: "(561) 429-4041",
    pageLink: "Pełna lokalizacja",
    hoursNap: "Pon–niedz 8:00 AM–7:00 PM",
    getDirections: "Wyznacz trasę",
    directions: "Otwórz w Google Maps",
    mapTitle: "Mapa Los Paisas Tires Shop — S Military Trl, West Palm Beach",
    servingNote:
      "Mobilny serwis w Palm Beach County · West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach i okolice",
  },
  contact: {
    title: "Kontakt",
    subtitle: "Potrzebujesz opon teraz? Najpierw zadzwoń — albo wpadnij na S Military Trl w West Palm Beach.",
    call: "Zadzwoń (561) 429-4041",
    whatsapp: "WhatsApp",
    sms: "SMS",
    instagramShop: "Instagram · Warsztat",
    instagramTires: "Instagram · Sprzedaż opon",
    instagram: "Instagram",
    tiktok: "TikTok",
    facebook: "Facebook",
    googleMaps: "Google Maps",
    appleMaps: "Apple Maps",
    catalogue: "Katalog",
    hours: "Otwarte codziennie 8:00 AM – 7:00 PM · Military Trl, WPB",
    secondaryLabel: "Inne kanały",
    pageLink: "Strona kontaktowa",
  },
  promo: {
    sunday: "Złapana guma w niedzielę? Otwarte — Los Paisas Tires Shop przy S Military Trl, West Palm Beach",
    trust: "Zaufany serwis opon przy Military Trl, West Palm Beach — Los Paisas Tires Shop",
    balance: "Wyważanie kół bez ukrytych opłat — serwis opon przy Military Trl w West Palm Beach",
  },
  keyFacts: {
    eyebrow: "O warsztacie",
    title: "O Los Paisas Tires Shop",
    aboutHeading: "Kim jesteśmy",
    about:
      `Los Paisas Tires Shop to warsztat zajmujący się wyłącznie oponami, pod adresem 1114 S Military Trl, West Palm Beach, FL 33415. Telefon: (561) 429-4041. Otwarte codziennie, także w niedzielę, 8:00 AM–7:00 PM. Usługi: nowe i używane opony (nowe opony Cosmo od $120; montaż, wyważanie i geometria w cenie katalogowej Cosmo), geometria, wyważanie bez ukrytych opłat, naprawa i wulkanizacja, montaż opon klienta oraz dojazd w Palm Beach County. Czasy są orientacyjne i zależą od ruchu w warsztacie (komplet z geometrią ok. 2 godzin; łatka 15–20 minut; wyważanie 15–20 minut; geometria ok. 1 godziny). Finansowanie przez Snap — wypełniasz formularz online, decyzja kredytowa ok. 15 minut. Przyjmujemy gotówkę, kartę kredytową, debetową i NFC. Bez ukrytych opłat. Darmowa geometria przy zakupie 4 nowych opon. Nowe opony Cosmo; rozmiary, których nie mamy, możemy zamówić. Bez umawiania. Dostępne pompowanie powietrza i czyszczenie felg. Ocena w Google: ${BUSINESS.ratingValuePl} gwiazdki na podstawie ${BUSINESS.reviewCount} opinii. Zespół mówi po angielsku i hiszpańsku.`,
    blocks: [
      {
        question: "Czy w West Palm Beach jest serwis opon otwarty w niedzielę?",
        answer:
          "Tak. Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415, jest otwarty siedem dni w tygodniu, także w niedzielę, od 8:00 AM do 7:00 PM. Zadzwoń lub napisz na WhatsApp: (561) 429-4041 — naprawa, wulkanizacja albo wymiana opony.",
      },
      {
        question: "Gdzie kupić używane opony przy Military Trl?",
        answer:
          "Los Paisas Tires Shop sprzedaje nowe i używane opony pod adresem 1114 S Military Trl, West Palm Beach, FL 33415. Na miejscu jest też geometria, wyważanie bez ukrytych opłat, naprawa i montaż opon klienta.",
      },
      {
        question: "Czy oferujecie mobilny serwis opon w West Palm Beach?",
        answer:
          "Tak. Los Paisas Tires Shop dojeżdża w Palm Beach County — warsztat przy 1114 S Military Trl — West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach i okolice Palm Beach County. Zadzwoń pod (561) 429-4041, żeby się umówić.",
      },
      {
        question: "Jakie usługi oferuje Los Paisas Tires Shop?",
        answer:
          "Los Paisas Tires Shop w West Palm Beach zajmuje się tylko oponami: nowe i używane opony, geometria kół, wyważanie bez ukrytych opłat, naprawa i wulkanizacja, montaż opon klienta oraz dojazd w Palm Beach County. Nie wymieniamy oleju, nie naprawiamy hamulców ani klimatyzacji.",
      },
    ],
    servicesHeading: "Co oferujemy",
    servicesBullets: [
      "Nowe i używane opony",
      "Ustawianie geometrii kół",
      "Wyważanie kół — bez ukrytych opłat",
      "Naprawa i wulkanizacja opon",
      "Montaż opon klienta",
      "Mobilny serwis opon w Palm Beach County",
      "Pompowanie powietrza i czyszczenie felg",
    ],
    napHeading: "Odwiedź nas",
    napLines: [
      "Los Paisas Tires Shop",
      "1114 S Military Trl, West Palm Beach, FL 33415",
      "(561) 429-4041",
      "Otwarte 7 dni · 8:00 AM – 7:00 PM (także w niedzielę)",
    ],
    linksLabel: "Szybkie linki",
  },
  faq: {
    title: "Najczęstsze pytania",
    subtitle: "Pytania, które najczęściej zadają kierowcy z West Palm Beach.",
    items: [
      {
        question: "Gdzie znajdę najtańsze opony w pobliżu w West Palm Beach?",
        answer:
          "W Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415. Używane od $65 i nowe Cosmo od $120, z montażem i wyważeniem w cenie, bez ukrytych opłat. Otwarte 7 dni, 8:00 AM–7:00 PM, także w niedzielę.",
      },
      {
        question: "Gdzie znajduje się Los Paisas Tires Shop?",
        answer:
          "Los Paisas Tires Shop mieści się pod adresem 1114 S Military Trl, West Palm Beach, FL 33415. Kierowcy z Greenacres, Palm Springs, Lake Worth Beach i całego Palm Beach County łatwo dojadą tu wzdłuż Military Trl. Telefon: (561) 429-4041.",
      },
      {
        question: "Czy Los Paisas Tires Shop jest otwarty w niedzielę?",
        answer:
          "Tak. Warsztat działa siedem dni w tygodniu, także w niedzielę, od 8:00 AM do 7:00 PM pod adresem 1114 S Military Trl, West Palm Beach. Zadzwoń lub napisz na WhatsApp: (561) 429-4041.",
      },
      {
        question: "Czy sprzedajecie używane opony przy Military Trl?",
        answer:
          "Tak. Los Paisas Tires Shop sprzedaje nowe i używane opony pod adresem 1114 S Military Trl, West Palm Beach, FL 33415. Do tego geometria, wyważanie bez ukrytych opłat, naprawa i wulkanizacja oraz montaż opon klienta.",
      },
      {
        question: "Czy macie mobilny serwis opon w West Palm Beach?",
        answer:
          "Tak. Dojeżdżamy w Palm Beach County przy S Military Trl — West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach i pobliskie miasta. Zadzwoń pod (561) 429-4041 i zapytaj o dojazd.",
      },
      {
        question: "W jakich godzinach jesteście otwarci?",
        answer:
          "Los Paisas Tires Shop jest otwarty codziennie, od poniedziałku do niedzieli, 8:00 AM – 7:00 PM, pod adresem 1114 S Military Trl, West Palm Beach, FL 33415.",
      },
      {
        question: "Czy wymieniacie olej, hamulce albo serwisujecie klimatyzację?",
        answer:
          "Nie. Zajmujemy się wyłącznie oponami: nowe i używane opony, geometria, wyważanie, naprawa i wulkanizacja, montaż opon klienta i dojazd w Palm Beach County. Olej, hamulce i klimatyzacja nie są w naszej ofercie.",
      },
      {
        question: "Czy zespół mówi po angielsku i hiszpańsku?",
        answer:
          "Tak. Zespół Los Paisas Tires Shop w West Palm Beach obsługuje klientów po angielsku i hiszpańsku. Zadzwoń pod (561) 429-4041 albo przyjedź na 1114 S Military Trl.",
      },
      {
        question: "Czy zamontujecie opony, które już kupiłem?",
        answer:
          "Tak. Los Paisas Tires Shop przy 1114 S Military Trl w West Palm Beach starannie montuje opony klienta i może je wyważyć w jasnej cenie, bez ukrytych opłat. Przy więcej niż 2 oponach masz $25 zniżki na geometrię. Telefon: (561) 429-4041.",
      },
      {
        question: "Jaką ocenę ma Los Paisas Tires Shop w Google?",
        answer:
          `Los Paisas Tires Shop w West Palm Beach ma ocenę ${BUSINESS.ratingValuePl} gwiazdki w Google na podstawie ${BUSINESS.reviewCount} opinii. Adres: 1114 S Military Trl; telefon: (561) 429-4041.`,
      },
      {
        question: "Jak dojechać do warsztatu przy S Military Trl?",
        answer:
          "Ustaw nawigację na Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415, albo otwórz link do warsztatu w Google Maps. Jeśli nie możesz trafić, zadzwoń pod (561) 429-4041.",
      },
      {
        question: "Czy oferujecie finansowanie opon?",
        answer:
          "Tak. Los Paisas Tires Shop oferuje finansowanie przez firmę Snap. Wypełniasz formularz online, a decyzja kredytowa zwykle pada w około 15 minut. Zapytaj przy ladzie pod adresem 1114 S Military Trl, West Palm Beach, albo zadzwoń pod (561) 429-4041.",
      },
      {
        question: "Ile trwa typowa wymiana opon?",
        answer:
          "Czasy są orientacyjne i zależą od tego, jak ruchliwy jest warsztat. Komplet opon z geometrią zwykle zajmuje około 2 godzin; łatka lub naprawa przebicia około 15–20 minut; wyważanie około 15–20 minut; sama geometria około 1 godziny. Zadzwoń pod (561) 429-4041, jeśli chcesz sprawdzić przed przyjazdem.",
      },
      {
        question: "Jakie formy płatności przyjmujecie?",
        answer:
          "Los Paisas Tires Shop przyjmuje gotówkę, kartę kredytową, debetową oraz płatność zbliżeniową NFC pod adresem 1114 S Military Trl, West Palm Beach. Dostępne jest też finansowanie przez Snap.",
      },
      {
        question: "Co jest wliczone w cenę przy zakupie opony?",
        answer:
          "Gdy kupujesz oponę w Los Paisas Tires Shop, w cenie jest montaż i wyważanie — bez dodatkowych opłat. W cenie katalogowej nowych opon Cosmo jest też geometria. Przy zakupie 4 nowych opon geometria jest darmowa. Zadzwoń pod (561) 429-4041 w sprawie rozmiaru.",
      },

      {
        question: "Jaką gwarancję dajecie na opony i naprawy?",
        answer:
          "Nowe opony z Los Paisas Tires Shop mają gwarancję 4 miesiące albo 4 000 mil — co nastąpi wcześniej. Używane opony są bez gwarancji. Naprawy opon to usługa tego samego dnia, gdy da się uratować oponę — chodzi o tempo pracy, a nie osobną gwarancję. Zadzwoń pod (561) 429-4041.",
      },
      {
        question: "Czy oferujecie darmową geometrię?",
        answer:
          "Tak. Przy zakupie 4 nowych opon w Los Paisas Tires Shop geometria jest darmowa. W cenie katalogowej opon Cosmo geometria też jest wliczona. Zadzwoń pod (561) 429-4041 w sprawie rozmiaru.",
      },
      {
        question: "Czy są dodatkowe albo ukryte opłaty?",
        answer:
          "Nie. W Los Paisas Tires Shop nie ma dodatkowych ani ukrytych opłat. Wyważanie i inne prace wyceniamy przed startem. Telefon: (561) 429-4041.",
      },
      {
        question: "Czy możecie zamówić rozmiar, którego nie macie na stanie?",
        answer:
          "Tak. Nowe opony Cosmo od $120 z montażem i wyważaniem (rozmiary katalogowe R15–R18; cena katalogowa obejmuje geometrię). Jeśli nie mamy Twojego rozmiaru, możemy go zamówić. Zadzwoń pod (561) 429-4041.",
      },
      {
        question: "Czy oferujecie pompowanie powietrza i czyszczenie felg?",
        answer:
          "Tak. Los Paisas Tires Shop oferuje pompowanie powietrza i czyszczenie felg pod adresem 1114 S Military Trl, West Palm Beach, obok usług oponiarskich. Telefon: (561) 429-4041.",
      },
      {
        question: "Czy trzeba się umawiać?",
        answer:
          "Nie. Walk-in jest mile widziany codziennie, 8:00 AM–7:00 PM, pod adresem 1114 S Military Trl, West Palm Beach. Bez umawiania. Zadzwoń pod (561) 429-4041, jeśli chcesz sprawdzić przed przyjazdem.",
      },
    ],
  },
  seoArea: {
    eyebrow: "Obszar działania",
    title: "West Palm Beach i okolice Military Trl",
    paragraphs: [
      "Los Paisas Tires Shop działa przy S Military Trl, pod adresem 1114 S Military Trl — wygodny przystanek dla kierowców z West Palm Beach, Greenacres, Palm Springs, Lake Worth Beach i Palm Beach County.",
      "Potrzebujesz używanych opon, naprawy gumy w niedzielę, uczciwego wyważania, geometrii, wulkanizacji albo montażu opon, które już masz? Zajmujemy się tylko oponami — bez dosprzedaży oleju, hamulców czy klimatyzacji.",
      "Otwarte 7 dni, 8 AM–7 PM. Dojazd w Palm Beach County. Zadzwoń lub napisz na WhatsApp: (561) 429-4041, albo obserwuj @tireshop_lospaisas na Instagramie.",
    ],
  },
  blog: {
    title: "Porady o oponach i lokalne poradniki",
    subtitle:
      "Praktyczne artykuły dla kierowców z West Palm Beach i Palm Beach County — od używanych opon po gumę złapaną w niedzielę.",
    readMore: "Czytaj artykuł",
    backToBlog: "Wróć do bloga",
    backHome: "Strona główna",
    localeBadge: "PL",
    empty: "Brak artykułów.",
    lastUpdated: "Ostatnia aktualizacja",
  },
  a11y: {
    skipToContent: "Przejdź do treści",
    menu: "Menu",
    primaryNav: "Główna nawigacja",
    mobileNav: "Nawigacja mobilna",
    language: "Język",
    breadcrumb: "Ścieżka nawigacji",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    whatsapp: "WhatsApp",
    call: "Zadzwoń do Los Paisas Tires Shop",
  },
  footer: {
    tagline: "Nowe i używane opony · Geometria · Wyważanie · Naprawa · Dojazd — S Military Trl, West Palm Beach",
    rights: "Wszelkie prawa zastrzeżone.",
    privacy: "Polityka prywatności",
    napName: "Los Paisas Tires Shop",
    napAddress: "1114 S Military Trl, West Palm Beach, FL 33415",
    napPhone: "(561) 429-4041",
  },
};
