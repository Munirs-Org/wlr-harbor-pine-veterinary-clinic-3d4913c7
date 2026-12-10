import type { Metadata } from "next";
import UrgentCareHero from "../components/urgent-care-hero";
import UrgentCareGuidance from "../components/urgent-care-guidance";
import UrgentCareCarePathComparison from "../components/urgent-care-care-path-comparison";
import UrgentCareCta from "../components/urgent-care-cta";

export const metadata: Metadata = {
  title: "Urgent Vet Care Portland Me | Harbor Official Site",
  description:
    "Discover urgent vet care portland me with Harbor & Pine Veterinary Clinic. Delivering dependable quality and verified care in Portland. Call us now.",
};

export default function UrgentCarePage() {
  return (
    <>
      <UrgentCareHero />
      <UrgentCareGuidance />
      <UrgentCareCarePathComparison />
      <UrgentCareCta />
    </>
  );
}
