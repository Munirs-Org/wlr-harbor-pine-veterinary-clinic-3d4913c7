import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactOptions from "../components/contact-options";
import ContactForm from "../components/contact-form";
import ContactServiceAreaBand from "../components/contact-service-area-band";

export const metadata: Metadata = {
  title: "Contact Harbor & Pine Veterinary Clinic: Harbor HQ",
  description:
    "Discover contact harbor & pine veterinary clinic with Harbor & Pine Veterinary Clinic. Offering verified quality and support in Portland. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactOptions />
      <ContactForm />
      <ContactServiceAreaBand />
    </>
  );
}
