import type { Metadata } from "next";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasNumberedServiceRows from "../../components/wlr-templates-service-areas-numbered-service-rows";
import WlrTemplatesServiceAreasServiceAreaFaq from "../../components/wlr-templates-service-areas-service-area-faq";
import WlrTemplatesServiceAreasBookingCta from "../../components/wlr-templates-service-areas-booking-cta";

export const metadata: Metadata = {
  title: "Wlr Templates/Service Areas | Harbor Official Site",
  description:
    "Discover wlr templates/service areas with Harbor & Pine Veterinary Clinic. Delivering dependable quality and verified care in Portland. Call us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasNumberedServiceRows />
      <WlrTemplatesServiceAreasServiceAreaFaq />
      <WlrTemplatesServiceAreasBookingCta />
    </>
  );
}
