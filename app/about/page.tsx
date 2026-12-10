import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutEditorial from "../components/about-editorial";
import AboutServiceAreaBand from "../components/about-service-area-band";
import AboutCta from "../components/about-cta";

export const metadata: Metadata = {
  title: "Harbor: About Harbor & Pine Veterinary Clinic (HQ)",
  description:
    "Discover about harbor & pine veterinary clinic with Harbor & Pine Veterinary Clinic. Offering verified quality and support in Portland. Call us now.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#faf8f4] text-[#1a1917]">
      <AboutHero />
      <AboutEditorial />
      <AboutServiceAreaBand />
      <AboutCta />
    </div>
  );
}
