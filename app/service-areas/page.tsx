import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasNumberedCommunityGrid from "../components/service-areas-numbered-community-grid";
import ServiceAreasClinicVisitGuide from "../components/service-areas-clinic-visit-guide";
import ServiceAreasConversionBand from "../components/service-areas-conversion-band";

export const metadata: Metadata = {
  title: "Veterinary Clinic Service Areas by Harbor - Center",
  description:
    "Discover veterinary clinic service areas with Harbor & Pine Veterinary Clinic. Serving Portland with dependable solutions and client care. Call today.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasNumberedCommunityGrid />
      <ServiceAreasClinicVisitGuide />
      <ServiceAreasConversionBand />
    </>
  );
}
