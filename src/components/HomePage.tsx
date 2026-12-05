import Header from "@/components/Header";
import HeroSplit from "@/components/HeroSplit";
import Services from "@/components/Services";
import HomeIntro from "@/components/HomeIntro";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import PriceStrip from "@/components/PriceStrip";
import Steps from "@/components/Steps";
import GalleryStrip from "@/components/GalleryStrip";
import MobileBar from "@/components/MobileBar";
import Faq from "@/components/Faq";
import KeyFacts from "@/components/KeyFacts";
import JsonLd from "@/components/JsonLd";
import { getDictionary } from "@/lib/i18n";
import {
  faqPageJsonLd,
  flatTireSundayHowToJsonLd,
} from "@/lib/seo";
import { HTML_LANG, type Locale } from "@/lib/routes";

/** Homepage for every locale ("Taller de Día" sketch): hero, price tags, services, steps, gallery, reviews, FAQ + KeyFacts, location. */
export default function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <>
      <JsonLd data={faqPageJsonLd(t.faq.items)} />
      {locale === "en" ? <JsonLd data={flatTireSundayHowToJsonLd()} /> : null}
      <Header />
      <main id="main-content" lang={HTML_LANG[locale]} className="dia">
        <HeroSplit />
        <PriceStrip />
        <Services layout="list" />
        <Steps />
        <GalleryStrip />
        <Reviews locale={locale} layout="featured" />
        <HomeIntro locale={locale} />
        <KeyFacts />
        <Faq />
        <Location />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
