import { GeneratedImage_a53_first_visit__hero_1 } from "../../components/generated-assets";

export default function FirstVisitHero() {
  return (
    <section
      aria-labelledby="first-visit-hero-heading"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height))] max-w-7xl flex-col justify-center px-6 py-8 md:px-12 lg:py-6">
        <div className="grid min-w-0 grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#9a3412]">
              Harbor &amp; Pine Veterinary Clinic
            </p>
            <h1
              id="first-visit-hero-heading"
              className="mt-3 max-w-[12ch] text-[clamp(2.25rem,4.5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-[#1a1917]"
            >
              Your pet&rsquo;s first visit
            </h1>
            <p className="mt-4 max-w-[34ch] text-base font-normal leading-relaxed text-[#1a1917] lg:text-lg">
              Bringing your dog or cat to our Portland clinic? Here&rsquo;s what
              to bring and what to expect when you arrive.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="First Visit Appointment"
                data-quote-mode="book"
                className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] bg-[#9a3412] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
              >
                Book an Appointment
              </button>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-base font-medium text-[#1a1917] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
              >
                Have a question? Contact us
              </a>
            </div>
          </div>
          <div className="relative min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-[#f2efe8]">
              <GeneratedImage_a53_first_visit__hero_1 className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
