import type { Locale } from "@/lib/routes";

export const PRIVACY_UPDATED = "2026-11-29";

export type PrivacyBlock = { type: "p"; text: string } | { type: "ul"; items: string[] };

export type PrivacyContent = {
  title: string;
  description: string;
  ogAlt: string;
  crumb: string;
  updated: string;
  intro: string;
  sections: { heading: string; blocks: PrivacyBlock[] }[];
};

export const PRIVACY: Record<Locale, PrivacyContent> = {
  en: {
    title: "Privacy Policy",
    description:
      "How Los Paisas Tires Shop in West Palm Beach collects, uses, and protects your information when you visit our website or contact the shop.",
    ogAlt: "Los Paisas Tires Shop — S Military Trl, West Palm Beach",
    crumb: "Privacy Policy",
    updated: "Last updated: November 29, 2026",
    intro:
      "This Privacy Policy explains how Los Paisas Tires Shop (\"we,\" \"us,\" or \"our\") collects, uses, and shares information when you visit lospaisastires.com, contact us, or use our shop services.",
    sections: [
      {
        heading: "Who we are",
        blocks: [
          {
            type: "p",
            text: "Los Paisas Tires Shop is the business responsible for this website and for the personal information we collect.",
          },
          {
            type: "ul",
            items: [
              "Address: 1114 S Military Trl, West Palm Beach, FL 33415",
              "Phone: (561) 429-4041",
            ],
          },
          {
            type: "p",
            text: "We are a tire shop in West Palm Beach, Florida, United States. To ask about this policy or about your information, call us or visit the shop during our open hours.",
          },
        ],
      },
      {
        heading: "Information we collect",
        blocks: [
          {
            type: "p",
            text: "Information you give us. We do not currently have a contact form on this website. If you call, text, or message us on WhatsApp, come into the shop, or reach us through our business listings, you may give us information such as your name, phone number, vehicle or tire details, and the reason for your visit. We use that information to respond and to provide our services.",
          },
          {
            type: "p",
            text: "Information collected automatically. When you visit the website, we and our service providers may collect technical and usage information, such as your IP address, browser and device type, pages you view, the date and time of your visit, approximate location derived from your IP address, and how you arrived at the site (for example, a referring link). This may be collected through cookies, similar technologies, and server or security logs.",
          },
        ],
      },
      {
        heading: "How we use information",
        blocks: [
          { type: "p", text: "We use the information we collect to:" },
          {
            type: "ul",
            items: [
              "Respond to your calls, messages, and requests",
              "Provide shop services you ask for",
              "Operate, maintain, and improve this website",
              "Measure how the site is used and how our advertising performs",
              "Protect the site, prevent fraud or abuse, and meet legal obligations",
            ],
          },
        ],
      },
      {
        heading: "Tools and third parties we use",
        blocks: [
          { type: "p", text: "This website uses:" },
          {
            type: "ul",
            items: [
              "Google Tag Manager (container GTM-NJ9WTKS4). This tool can load other Google tags, for example Google Analytics or Google Ads, including for analytics and advertising measurement. Those tags may use cookies or similar technologies. We may use Google Consent Mode with these tags. When a consent banner is available on the site, your choices can affect whether certain measurement or advertising tags run.",
              "Cloudflare. We host the site on Cloudflare and use Cloudflare for security and performance. Cloudflare may also provide Cloudflare Web Analytics. Cloudflare may process technical data such as IP addresses and request information to deliver and protect the site.",
              "Google Maps. Some pages, such as our location and contact pages, embed a Google Map. Google may collect data according to its own privacy policy when that map is shown.",
              "Links to other services. We link to our Google Business Profile, WhatsApp, Facebook, Instagram, TikTok, and similar services. If you follow those links, those companies collect and use information under their own policies. We do not control their sites or apps.",
            ],
          },
        ],
      },
      {
        heading: "Cookies and how to control them",
        blocks: [
          {
            type: "p",
            text: "Cookies and similar technologies may be used for essential site functions, security, analytics, and advertising measurement.",
          },
          { type: "p", text: "You can control cookies in these ways:" },
          {
            type: "ul",
            items: [
              "If a consent banner or cookie settings are available on this site, use them to choose or change your preferences.",
              "Use your browser settings to block or delete cookies. The help section of your browser explains how.",
              "For Google Analytics, you can install the [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout).",
              "For Google advertising, you can review or change your settings at [Google Ads Settings](https://adssettings.google.com).",
            ],
          },
          { type: "p", text: "Blocking some cookies may affect how the site works." },
        ],
      },
      {
        heading: "How we share information",
        blocks: [
          { type: "p", text: "We do not sell your personal information." },
          {
            type: "p",
            text: "We may share information with service providers that help us operate the website, measure its use, or provide our services (for example, Google, Cloudflare, and communications tools such as WhatsApp). We may also share information if the law requires it, to protect our rights or safety, or in connection with a business transfer. Those providers process information under their own terms and privacy policies.",
          },
        ],
      },
      {
        heading: "How long we keep information",
        blocks: [
          {
            type: "p",
            text: "We keep information only as long as we need it for the purposes described in this policy, to provide our services, to keep records we reasonably need for the shop, or as required by law. How long that is can depend on the type of information and the reason we have it. Technical logs and analytics data are often kept for a shorter period.",
          },
        ],
      },
      {
        heading: "Security",
        blocks: [
          {
            type: "p",
            text: "We take reasonable steps to protect personal information. No website or transmission is completely secure, so we cannot guarantee absolute security.",
          },
        ],
      },
      {
        heading: "Children",
        blocks: [
          {
            type: "p",
            text: "This website and our shop services are not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has given us personal information, please call us and we will take steps to delete it.",
          },
        ],
      },
      {
        heading: "Your rights",
        blocks: [
          {
            type: "p",
            text: "You can ask us to access, correct, or delete personal information we have about you. To make a request, call (561) 429-4041 or visit us at 1114 S Military Trl, West Palm Beach, FL 33415. We may need to confirm it is you before we fulfill a request. We may not be able to delete information we must keep for legal or legitimate business reasons.",
          },
          {
            type: "p",
            text: "Depending on where you live, you may have additional rights:",
          },
          {
            type: "ul",
            items: [
              "If you are a California resident or a resident of another U.S. state with privacy laws, you may have rights to know, access, correct, or delete personal information, and to opt out of certain sharing or targeted advertising, where those laws apply. We do not sell personal information. To exercise these rights, contact us by phone or in person as described above.",
              "If you are in the European Economic Area, the United Kingdom, or Switzerland, you may have rights under applicable data protection law, including the GDPR, such as the right to access, correct, delete, or restrict the use of your personal information, to object to certain processing, to data portability, and to lodge a complaint with a supervisory authority. Because we are a local shop in Florida, we collect information mainly to run the shop and this website. To exercise these rights, contact us by phone or in person.",
            ],
          },
          {
            type: "p",
            text: "We do not offer an email contact for privacy requests at this time.",
          },
        ],
      },
      {
        heading: "Changes to this policy",
        blocks: [
          {
            type: "p",
            text: 'We may update this Privacy Policy from time to time. The "Last updated" date at the top will change when we do. The updated policy will apply when it is posted on this page.',
          },
        ],
      },
      {
        heading: "Contact",
        blocks: [
          {
            type: "p",
            text: "Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415. Phone: (561) 429-4041.",
          },
        ],
      },
    ],
  },
  es: {
    title: "Política de privacidad",
    description:
      "Cómo Los Paisas Tires Shop en West Palm Beach recopila, usa y protege su información cuando visita nuestro sitio web o se comunica con el taller.",
    ogAlt: "Los Paisas Tires Shop — S Military Trl, West Palm Beach",
    crumb: "Política de privacidad",
    updated: "Última actualización: 29 de noviembre de 2026",
    intro:
      "Esta Política de privacidad explica cómo Los Paisas Tires Shop («nosotros») recopila, usa y comparte información cuando usted visita lospaisastires.com, se comunica con nosotros o usa los servicios del taller.",
    sections: [
      {
        heading: "Quiénes somos",
        blocks: [
          {
            type: "p",
            text: "Los Paisas Tires Shop es el negocio responsable de este sitio web y de la información personal que recopilamos.",
          },
          {
            type: "ul",
            items: [
              "Dirección: 1114 S Military Trl, West Palm Beach, FL 33415",
              "Teléfono: (561) 429-4041",
            ],
          },
          {
            type: "p",
            text: "Somos un taller de llantas en West Palm Beach, Florida, Estados Unidos. Si tiene preguntas sobre esta política o sobre su información, llámenos o visítenos en el horario de atención.",
          },
        ],
      },
      {
        heading: "Información que recopilamos",
        blocks: [
          {
            type: "p",
            text: "Información que usted nos da. En este momento no hay un formulario de contacto en este sitio web. Si nos llama, nos envía un mensaje de texto o por WhatsApp, viene al taller o nos contacta a través de nuestras fichas de negocio, puede darnos información como su nombre, número de teléfono, datos del vehículo o de las llantas y el motivo de su visita. Usamos esa información para responderle y prestarle el servicio.",
          },
          {
            type: "p",
            text: "Información recopilada de forma automática. Cuando visita el sitio, nosotros y nuestros proveedores de servicios podemos recopilar información técnica y de uso, como su dirección IP, el tipo de navegador y dispositivo, las páginas que consulta, la fecha y hora de la visita, una ubicación aproximada derivada de su dirección IP y cómo llegó al sitio (por ejemplo, un enlace de referencia). Esto puede recopilarse mediante cookies, tecnologías similares y registros del servidor o de seguridad.",
          },
        ],
      },
      {
        heading: "Cómo usamos la información",
        blocks: [
          { type: "p", text: "Usamos la información que recopilamos para:" },
          {
            type: "ul",
            items: [
              "Responder a sus llamadas, mensajes y solicitudes",
              "Prestar los servicios del taller que usted pide",
              "Operar, mantener y mejorar este sitio web",
              "Medir el uso del sitio y el rendimiento de nuestra publicidad",
              "Proteger el sitio, prevenir fraude o abuso y cumplir obligaciones legales",
            ],
          },
        ],
      },
      {
        heading: "Herramientas y terceros que usamos",
        blocks: [
          { type: "p", text: "Este sitio usa:" },
          {
            type: "ul",
            items: [
              "Google Tag Manager (contenedor GTM-NJ9WTKS4). Esta herramienta puede cargar otras etiquetas de Google, por ejemplo Google Analytics o Google Ads, incluso para analítica y medición de publicidad. Esas etiquetas pueden usar cookies o tecnologías similares. Podemos usar el Modo de consentimiento de Google (Google Consent Mode) con estas etiquetas. Cuando haya un banner de consentimiento en el sitio, sus elecciones pueden afectar si se ejecutan ciertas etiquetas de medición o publicidad.",
              "Cloudflare. Alojamos el sitio en Cloudflare y lo usamos para seguridad y rendimiento. Cloudflare también puede proporcionar Cloudflare Web Analytics. Cloudflare puede procesar datos técnicos, como direcciones IP e información de las solicitudes, para entregar y proteger el sitio.",
              "Google Maps. En algunas páginas, como Ubicación y Contacto, hay un mapa de Google integrado. Google puede recopilar datos según su propia política de privacidad cuando se muestra ese mapa.",
              "Enlaces a otros servicios. Enlazamos a nuestro Perfil de Empresa en Google, WhatsApp, Facebook, Instagram, TikTok y servicios similares. Si sigue esos enlaces, esas empresas recopilan y usan información según sus propias políticas. No controlamos sus sitios ni sus aplicaciones.",
            ],
          },
        ],
      },
      {
        heading: "Cookies y cómo controlarlas",
        blocks: [
          {
            type: "p",
            text: "Las cookies y tecnologías similares pueden usarse para funciones esenciales del sitio, seguridad, analítica y medición de publicidad.",
          },
          { type: "p", text: "Puede controlar las cookies de estas formas:" },
          {
            type: "ul",
            items: [
              "Si hay un banner de consentimiento o unos ajustes de cookies en este sitio, úselos para elegir o cambiar sus preferencias.",
              "Use la configuración de su navegador para bloquear o eliminar cookies. La sección de ayuda de su navegador explica cómo hacerlo.",
              "Para Google Analytics, puede instalar el [complemento de inhabilitación de Google Analytics](https://tools.google.com/dlpage/gaoptout).",
              "Para la publicidad de Google, puede revisar o cambiar sus ajustes en [Configuración de anuncios de Google](https://adssettings.google.com).",
            ],
          },
          {
            type: "p",
            text: "Bloquear algunas cookies puede afectar el funcionamiento del sitio.",
          },
        ],
      },
      {
        heading: "Cómo compartimos la información",
        blocks: [
          { type: "p", text: "No vendemos su información personal." },
          {
            type: "p",
            text: "Podemos compartir información con proveedores de servicios que nos ayudan a operar el sitio, medir su uso o prestar nuestros servicios (por ejemplo, Google, Cloudflare y herramientas de comunicación como WhatsApp). También podemos compartir información si la ley lo exige, para proteger nuestros derechos o la seguridad, o en relación con una transferencia del negocio. Esos proveedores procesan la información según sus propios términos y políticas de privacidad.",
          },
        ],
      },
      {
        heading: "Cuánto tiempo conservamos la información",
        blocks: [
          {
            type: "p",
            text: "Conservamos la información solo el tiempo necesario para los fines descritos en esta política, para prestar nuestros servicios, para mantener registros que el taller razonablemente necesita o según lo exija la ley. Ese plazo puede depender del tipo de información y del motivo por el que la tenemos. Los registros técnicos y los datos de analítica suelen conservarse durante un período más corto.",
          },
        ],
      },
      {
        heading: "Seguridad",
        blocks: [
          {
            type: "p",
            text: "Tomamos medidas razonables para proteger la información personal. Ningún sitio web ni ninguna transmisión es completamente seguro, por lo que no podemos garantizar una seguridad absoluta.",
          },
        ],
      },
      {
        heading: "Menores",
        blocks: [
          {
            type: "p",
            text: "Este sitio web y los servicios del taller no están dirigidos a menores de 13 años. No recopilamos a sabiendas información personal de menores de 13 años. Si cree que un menor nos ha dado información personal, llámenos y tomaremos medidas para eliminarla.",
          },
        ],
      },
      {
        heading: "Sus derechos",
        blocks: [
          {
            type: "p",
            text: "Puede pedirnos acceso, corrección o eliminación de la información personal que tenemos sobre usted. Para hacer una solicitud, llame al (561) 429-4041 o visítenos en 1114 S Military Trl, West Palm Beach, FL 33415. Es posible que debamos confirmar su identidad antes de atender la solicitud. Es posible que no podamos eliminar información que debemos conservar por motivos legales o de negocio legítimos.",
          },
          {
            type: "p",
            text: "Según el lugar donde viva, puede tener derechos adicionales:",
          },
          {
            type: "ul",
            items: [
              "Si es residente de California o de otro estado de EE. UU. con leyes de privacidad, puede tener derechos a conocer, acceder, corregir o eliminar información personal, y a oponerse a cierta compartición o a la publicidad dirigida, cuando esas leyes apliquen. No vendemos información personal. Para ejercer estos derechos, contáctenos por teléfono o en persona, como se indica arriba.",
              "Si está en el Espacio Económico Europeo, el Reino Unido o Suiza, puede tener derechos según la ley de protección de datos aplicable, incluido el RGPD, como el derecho a acceder, corregir, eliminar o limitar el uso de su información personal, a oponerse a ciertos tratamientos, a la portabilidad de los datos y a presentar una reclamación ante una autoridad de control. Como somos un taller local en Florida, recopilamos información principalmente para operar el taller y este sitio. Para ejercer estos derechos, contáctenos por teléfono o en persona.",
            ],
          },
          {
            type: "p",
            text: "Por ahora no ofrecemos un correo electrónico para solicitudes de privacidad.",
          },
        ],
      },
      {
        heading: "Cambios a esta política",
        blocks: [
          {
            type: "p",
            text: "Podemos actualizar esta Política de privacidad de vez en cuando. Cuando lo hagamos, cambiará la fecha de «Última actualización» en la parte superior. La política actualizada aplicará cuando se publique en esta página.",
          },
        ],
      },
      {
        heading: "Contacto",
        blocks: [
          {
            type: "p",
            text: "Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415. Teléfono: (561) 429-4041.",
          },
        ],
      },
    ],
  },
  pl: {
    title: "Polityka prywatności",
    description:
      "Jak Los Paisas Tires Shop w West Palm Beach zbiera, wykorzystuje i chroni Twoje dane, gdy odwiedzasz naszą stronę lub kontaktujesz się z warsztatem.",
    ogAlt: "Los Paisas Tires Shop — S Military Trl, West Palm Beach",
    crumb: "Polityka prywatności",
    updated: "Ostatnia aktualizacja: 29 listopada 2026",
    intro:
      "Niniejsza Polityka prywatności wyjaśnia, w jaki sposób Los Paisas Tires Shop („my”) zbiera, wykorzystuje i udostępnia informacje, gdy odwiedzasz lospaisastires.com, kontaktujesz się z nami lub korzystasz z usług warsztatu.",
    sections: [
      {
        heading: "Kim jesteśmy",
        blocks: [
          {
            type: "p",
            text: "Los Paisas Tires Shop jest firmą odpowiedzialną za tę stronę internetową i za dane osobowe, które zbieramy.",
          },
          {
            type: "ul",
            items: [
              "Adres: 1114 S Military Trl, West Palm Beach, FL 33415",
              "Telefon: (561) 429-4041",
            ],
          },
          {
            type: "p",
            text: "Jesteśmy warsztatem oponiarskim w West Palm Beach na Florydzie, w Stanach Zjednoczonych. Jeśli masz pytania dotyczące tej polityki lub swoich danych, zadzwoń do nas lub odwiedź warsztat w godzinach otwarcia.",
          },
        ],
      },
      {
        heading: "Jakie dane zbieramy",
        blocks: [
          {
            type: "p",
            text: "Informacje, które nam podajesz. Na tej stronie nie ma obecnie formularza kontaktowego. Jeśli dzwonisz, wysyłasz SMS-a lub wiadomość na WhatsApp, przychodzisz do warsztatu albo kontaktujesz się z nami przez nasze wizytówki firmowe, możesz podać nam takie dane jak imię i nazwisko, numer telefonu, informacje o pojeździe lub oponach oraz powód wizyty. Używamy tych informacji, żeby odpowiedzieć i świadczyć usługi.",
          },
          {
            type: "p",
            text: "Informacje zbierane automatycznie. Gdy odwiedzasz stronę, my i nasi dostawcy usług możemy zbierać dane techniczne i informacje o korzystaniu ze strony, takie jak adres IP, typ przeglądarki i urządzenia, przeglądane strony, data i godzina wizyty, przybliżona lokalizacja wynikająca z adresu IP oraz sposób, w jaki trafiłeś na stronę (na przykład przez link odsyłający). Dane te mogą być zbierane za pomocą plików cookies, podobnych technologii oraz dzienników serwera lub zabezpieczeń.",
          },
        ],
      },
      {
        heading: "Jak wykorzystujemy dane",
        blocks: [
          { type: "p", text: "Wykorzystujemy zbierane informacje, aby:" },
          {
            type: "ul",
            items: [
              "Odpowiadać na telefony, wiadomości i zgłoszenia",
              "Świadczyć usługi warsztatu, o które prosisz",
              "Obsługiwać, utrzymywać i ulepszać tę stronę",
              "Mierzyć, jak strona jest używana i jak działa nasza reklama",
              "Chronić stronę, zapobiegać nadużyciom i oszustwom oraz spełniać obowiązki prawne",
            ],
          },
        ],
      },
      {
        heading: "Narzędzia i podmioty trzecie",
        blocks: [
          { type: "p", text: "Ta strona korzysta z:" },
          {
            type: "ul",
            items: [
              "Google Tag Manager (kontener GTM-NJ9WTKS4). To narzędzie może wczytywać inne tagi Google, na przykład Google Analytics lub Google Ads, w tym do analityki i pomiaru reklamy. Tagi te mogą używać plików cookies lub podobnych technologii. Wraz z tymi tagami możemy stosować Google Consent Mode (tryb zgody Google). Gdy na stronie będzie dostępny baner zgody, Twoje wybory mogą wpływać na to, czy niektóre tagi pomiarowe lub reklamowe się uruchomią.",
              "Cloudflare. Hostujemy stronę w Cloudflare i korzystamy z Cloudflare do bezpieczeństwa i wydajności. Cloudflare może też zapewniać Cloudflare Web Analytics. Cloudflare może przetwarzać dane techniczne, takie jak adresy IP i informacje o żądaniach, aby dostarczać i chronić stronę.",
              "Google Maps. Na niektórych stronach, na przykład Lokalizacja i Kontakt, jest osadzona mapa Google. Google może zbierać dane zgodnie z własną polityką prywatności, gdy mapa jest wyświetlana.",
              "Linki do innych usług. Linkujemy do naszego Profilu Firmy w Google, WhatsApp, Facebooka, Instagrama, TikToka i podobnych usług. Jeśli przejdziesz tymi linkami, te firmy zbierają i wykorzystują informacje na podstawie własnych polityk. Nie kontrolujemy ich stron ani aplikacji.",
            ],
          },
        ],
      },
      {
        heading: "Pliki cookies i jak je kontrolować",
        blocks: [
          {
            type: "p",
            text: "Pliki cookies i podobne technologie mogą być używane do niezbędnych funkcji strony, bezpieczeństwa, analityki i pomiaru reklamy.",
          },
          { type: "p", text: "Możesz kontrolować pliki cookies w taki sposób:" },
          {
            type: "ul",
            items: [
              "Jeśli na stronie jest baner zgody lub ustawienia plików cookies, użyj ich, żeby wybrać lub zmienić swoje preferencje.",
              "W ustawieniach przeglądarki możesz blokować lub usuwać pliki cookies. W pomocy przeglądarki jest opis, jak to zrobić.",
              "W przypadku Google Analytics możesz zainstalować [dodatek blokujący Google Analytics](https://tools.google.com/dlpage/gaoptout).",
              "W przypadku reklam Google możesz sprawdzić lub zmienić ustawienia na stronie [Ustawienia reklam Google](https://adssettings.google.com).",
            ],
          },
          {
            type: "p",
            text: "Zablokowanie części plików cookies może wpłynąć na działanie strony.",
          },
        ],
      },
      {
        heading: "Udostępnianie informacji",
        blocks: [
          { type: "p", text: "Nie sprzedajemy Twoich danych osobowych." },
          {
            type: "p",
            text: "Możemy udostępniać informacje dostawcom usług, którzy pomagają nam obsługiwać stronę, mierzyć jej użycie lub świadczyć nasze usługi (na przykład Google, Cloudflare i narzędzia komunikacji takie jak WhatsApp). Możemy też udostępnić informacje, jeśli wymaga tego prawo, w celu ochrony naszych praw lub bezpieczeństwa albo w związku z przekazaniem działalności. Ci dostawcy przetwarzają informacje na podstawie własnych regulaminów i polityk prywatności.",
          },
        ],
      },
      {
        heading: "Jak długo przechowujemy dane",
        blocks: [
          {
            type: "p",
            text: "Przechowujemy informacje tylko tak długo, jak jest to potrzebne do celów opisanych w tej polityce, do świadczenia usług, do prowadzenia dokumentacji, której warsztat w uzasadniony sposób potrzebuje, albo zgodnie z wymogami prawa. Czas ten może zależeć od rodzaju informacji i powodu, dla którego je mamy. Dzienniki techniczne i dane analityczne są zwykle przechowywane krócej.",
          },
        ],
      },
      {
        heading: "Bezpieczeństwo",
        blocks: [
          {
            type: "p",
            text: "Podejmujemy uzasadnione kroki, aby chronić dane osobowe. Żadna strona internetowa ani transmisja nie jest w pełni bezpieczna, dlatego nie możemy zagwarantować absolutnego bezpieczeństwa.",
          },
        ],
      },
      {
        heading: "Dzieci",
        blocks: [
          {
            type: "p",
            text: "Ta strona i usługi warsztatu nie są skierowane do dzieci poniżej 13. roku życia. Świadomie nie zbieramy danych osobowych dzieci poniżej 13. roku życia. Jeśli uważasz, że dziecko przekazało nam dane osobowe, zadzwoń do nas — podejmiemy kroki, żeby je usunąć.",
          },
        ],
      },
      {
        heading: "Twoje prawa",
        blocks: [
          {
            type: "p",
            text: "Możesz poprosić nas o dostęp do danych osobowych, które o Tobie mamy, o ich sprostowanie lub usunięcie. Żeby złożyć wniosek, zadzwoń pod numer (561) 429-4041 albo odwiedź nas pod adresem 1114 S Military Trl, West Palm Beach, FL 33415. Przed realizacją wniosku możemy musieć potwierdzić Twoją tożsamość. Możemy nie być w stanie usunąć informacji, które musimy zachować z powodów prawnych lub uzasadnionych potrzeb biznesowych.",
          },
          {
            type: "p",
            text: "W zależności od miejsca zamieszkania możesz mieć dodatkowe prawa:",
          },
          {
            type: "ul",
            items: [
              "Jeśli mieszkasz w Kalifornii lub w innym stanie USA z przepisami o ochronie prywatności, możesz mieć prawo do informacji, dostępu, sprostowania lub usunięcia danych osobowych oraz do rezygnacji z określonego udostępniania lub reklamy ukierunkowanej, o ile te przepisy mają zastosowanie. Nie sprzedajemy danych osobowych. Żeby skorzystać z tych praw, skontaktuj się z nami telefonicznie lub osobiście, jak opisano powyżej.",
              "Jeśli jesteś w Europejskim Obszarze Gospodarczym, w Zjednoczonym Królestwie lub w Szwajcarii, możesz mieć prawa wynikające z obowiązującego prawa ochrony danych, w tym RODO, takie jak prawo dostępu, sprostowania, usunięcia lub ograniczenia wykorzystania danych osobowych, sprzeciwu wobec określonego przetwarzania, przenoszenia danych oraz złożenia skargi do organu nadzorczego. Jesteśmy lokalnym warsztatem na Florydzie i zbieramy informacje głównie po to, żeby prowadzić warsztat i tę stronę. Żeby skorzystać z tych praw, skontaktuj się z nami telefonicznie lub osobiście.",
            ],
          },
          {
            type: "p",
            text: "Na razie nie oferujemy adresu e-mail do wniosków dotyczących prywatności.",
          },
        ],
      },
      {
        heading: "Zmiany w tej polityce",
        blocks: [
          {
            type: "p",
            text: "Możemy od czasu do czasu aktualizować tę Politykę prywatności. Wtedy zmieni się data „Ostatnia aktualizacja” na górze strony. Zaktualizowana polityka obowiązuje od momentu publikacji na tej stronie.",
          },
        ],
      },
      {
        heading: "Kontakt",
        blocks: [
          {
            type: "p",
            text: "Los Paisas Tires Shop, 1114 S Military Trl, West Palm Beach, FL 33415. Telefon: (561) 429-4041.",
          },
        ],
      },
    ],
  },
};
