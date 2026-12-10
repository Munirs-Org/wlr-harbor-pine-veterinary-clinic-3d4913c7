import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogTopicCardGroups from "../components/blog-topic-card-groups";
import BlogEditorialSteps from "../components/blog-editorial-steps";
import BlogPairedBookingPanels from "../components/blog-paired-booking-panels";

export const metadata: Metadata = {
  title: "Veterinary Clinic Blog by Harbor & - Official Site",
  description:
    "Discover veterinary clinic blog with Harbor & Pine Veterinary Clinic. Featuring verified standards and dedicated client care in Portland. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogTopicCardGroups />
      <BlogEditorialSteps />
      <BlogPairedBookingPanels />
    </>
  );
}
