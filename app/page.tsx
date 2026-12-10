import HomeFaqContactPanels from "./components/home-faq-contact-panels";
import HomeHero from "./components/home-hero";
import HomeInsetCareBand from "./components/home-inset-care-band";
import HomeNumberedServiceRows from "./components/home-numbered-service-rows";
import HomeServiceAreaBand from "./components/home-service-area-band";
import HomeVisitChecklist from "./components/home-visit-checklist";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeNumberedServiceRows />
      <HomeInsetCareBand />
      <HomeVisitChecklist />
      <HomeServiceAreaBand />
      <HomeFaqContactPanels />
    </>
  );
}
