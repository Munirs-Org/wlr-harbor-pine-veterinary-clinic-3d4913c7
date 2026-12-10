import Link from "next/link";
import { PawPrint } from "lucide-react";
import { GeneratedImage_a53_home__hero_1 } from "../../components/generated-assets";

export default function HomeHero() {
  return (
    <section
      id="home-hero"
      aria-labelledby="home-hero-heading"
      className="wlr-bg-editorial-rules relative isolate w-full overflow-hidden bg-[var(--color-background)]"
    >
      <div className="relative flex min-h-[calc(100svh-var(--site-header-height))] items-center">
        {/* Hero background photo layer */}
        <div className="absolute inset-0 -z-10">
          <GeneratedImage_a53_home__hero_1 className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
          {/* Directional edge gradient: ivory fading from the left, stopping partway across */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#faf8f4] via-[#faf8f4]/85 to-transparent lg:via-[#faf8f4]/60 lg:to-transparent"
            style={{ backgroundSize: "100% 100%", backgroundPosition: "left center" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-full max-w-[62%] bg-gradient-to-r from-[#faf8f4] to-transparent"
          />
        </div>

        <div className="mx-auto w-full max-w-[1440px] px-6 py-6 lg:px-10 lg:py-[clamp(24px,3vw,48px)]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10">
            {/* Quiet copy panel */}
            <div className="min-w-0 max-w-xl">
              <p className="text-sm font-medium text-[#9a3412]">
                Harbor &amp; Pine Veterinary Clinic
              </p>
              <h1
                id="home-hero-heading"
                className="mt-3 max-w-[14ch] text-balance text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#1a1917]"
              >
                Veterinary Clinic in Portland
              </h1>
              <p className="mt-4 max-w-[35ch] text-base font-normal leading-relaxed text-[#1a1917]">
                We care for dogs and cats in Portland, Maine, from routine
                checkups to visits that can&rsquo;t wait.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <button
                  type="button"
                  data-open-quote="Veterinary Appointment"
                  data-quote-mode="book"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
                >
                  Book an Appointment
                </button>
                <Link
                  href="/veterinary-services"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1917] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] rounded-sm"
                >
                  <PawPrint aria-hidden="true" className="h-4 w-4 text-[#9a3412]" />
                  Explore Services
                </Link>
              </div>
            </div>

            {/* Right column stays open so the photo subject reads cleanly */}
            <div aria-hidden="true" className="hidden min-h-[320px] lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
