import Link from "next/link";
import { Sparkle } from "lucide-react";
import { GeneratedImage_a53_about__hero_1 } from "../../components/generated-assets";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="wlr-bg-editorial-rules relative isolate w-full overflow-hidden bg-[#faf8f4]"
    >
      {/* Full-bleed photograph background layer */}
      <div className="absolute inset-0 -z-10">
        <GeneratedImage_a53_about__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* Warm charcoal scrim, strongest at left, fading before the clinical interaction */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1a1917]/85 via-[#1a1917]/55 to-transparent md:to-[#1a1917]/0"
          style={{ background: "linear-gradient(to right, rgba(26,25,23,0.88) 0%, rgba(26,25,23,0.62) 34%, rgba(26,25,23,0.18) 58%, rgba(26,25,23,0) 74%)" }}
        />
      </div>

      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height))] w-full max-w-7xl items-center px-6 py-10 md:px-12 md:py-12">
        <div className="grid min-w-0 w-full grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="col-span-1 md:col-span-6">
            <p className="text-sm font-medium text-white/80">Harbor &amp; Pine Veterinary Clinic</p>
            <h1
              id="about-hero-heading"
              className="mt-3 max-w-[28rem] text-balance text-[clamp(2rem,3.25vw,3.25rem)] font-semibold leading-[1.08] tracking-tight text-[#14161a]"
            >
              About Harbor &amp; Pine Veterinary Clinic
            </h1>
            <p className="mt-4 max-w-[34ch] text-base font-normal leading-relaxed text-white/90 md:text-lg">
              Veterinary care for dogs and cats in Portland, Maine.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="button"
                data-open-quote="Book an Appointment"
                data-quote-mode="book"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1917]"
              >
                Book an Appointment
              </button>
              <Link
                href="/veterinary-services"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#14161a] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
              >
                <Sparkle aria-hidden="true" className="h-4 w-4" />
                Explore Services
              </Link>
            </div>
            <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-white/70">
              For urgent concerns, please call us before heading in. For everything else, we are glad to help.
            </p>
          </div>
          <div className="col-span-1 md:col-span-6" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
