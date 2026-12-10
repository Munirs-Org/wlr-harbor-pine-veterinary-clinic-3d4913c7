import type { Metadata } from "next";
import FirstVisitHero from "../components/first-visit-hero";
import FirstVisitVisitPreparationBand from "../components/first-visit-visit-preparation-band";
import FirstVisitNumberedServicePanels from "../components/first-visit-numbered-service-panels";
import FirstVisitBookingCta from "../components/first-visit-booking-cta";

export const metadata: Metadata = {
  title: "Veterinary Clinic First Visit by Harbor - Overview",
  description:
    "Discover veterinary clinic first visit with Harbor & Pine Veterinary Clinic. Delivering dependable quality and verified care in Portland. Call us now.",
};

export default function FirstVisitPage() {
  return (
    <>
      <FirstVisitHero />
      <FirstVisitVisitPreparationBand />
      <FirstVisitNumberedServicePanels />
      <FirstVisitBookingCta />
    </>
  );
}
