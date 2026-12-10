import type { Metadata } from "next";
import VeterinaryServicesHero from "../components/veterinary-services-hero";
import VeterinaryServicesNumberedServiceDirectory from "../components/veterinary-services-numbered-service-directory";
import VeterinaryServicesVisitGuidancePair from "../components/veterinary-services-visit-guidance-pair";
import VeterinaryServicesInsetBookingCta from "../components/veterinary-services-inset-booking-cta";

export const metadata: Metadata = {
  title: "Veterinary Services Portland Me by Harbor - Center",
  description:
    "Discover veterinary services portland me with Harbor & Pine Veterinary Clinic. Serving Portland with dependable solutions and client care. Call today.",
};

export default function VeterinaryServicesPage() {
  return (
    <>
      <VeterinaryServicesHero />
      <VeterinaryServicesNumberedServiceDirectory />
      <VeterinaryServicesVisitGuidancePair />
      <VeterinaryServicesInsetBookingCta />
    </>
  );
}
