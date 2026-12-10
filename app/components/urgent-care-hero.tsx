import Link from "next/link";
import {
  GeneratedImage_a53_urgent_care__hero_1,
  GeneratedImage_a53_urgent_care__hero_2,
} from "../../components/generated-assets";

export default function UrgentCareHero() {
  return (
    <section
      id="urgent-care-hero"
      aria-labelledby="urgent-care-hero-heading"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto grid min-h-[calc(100svh-var(--site-header-height))] max-w-7xl grid-cols-1 items-center gap-8 px-6 py-[clamp(24px,3vw,48px)] md:px-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-10 lg:px-10">
        {/* Left copy panel */}
        <div className="min-w-0">
          <p className="text-sm font-medium tracking-wide text-[#9a3412]">
            Portland, Maine
          </p>
          <h1
            id="urgent-care-hero-heading"
            className="mt-3 max-w-[15ch] text-balance text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.04] tracking-tight text-[#1a1917]"
          >
            Urgent care for dogs and cats
          </h1>
          <p className="mt-5 max-w-[38ch] text-base font-normal leading-relaxed text-[#1a1917] md:text-lg">
            Call Harbor &amp; Pine before you travel to confirm urgent care
            availability.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              data-open-quote="Urgent care appointment"
              data-quote-mode="book"
              className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Request an appointment
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[8px] border border-[#dcd6ca] bg-[#faf8f4] px-6 py-3 text-base font-medium text-[#1a1917] transition-colors duration-200 hover:bg-[#f2efe8] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Contact the clinic
            </Link>
          </div>
        </div>

        {/* Right photo bento: larger dog tile + full-height cat companion */}
        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="relative min-h-[240px] overflow-hidden rounded-[14px] border border-[#dcd6ca] sm:min-h-[420px]">
            <GeneratedImage_a53_urgent_care__hero_1 className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="relative min-h-[240px] overflow-hidden rounded-[14px] border border-[#dcd6ca] sm:min-h-[420px]">
            <GeneratedImage_a53_urgent_care__hero_2 className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
