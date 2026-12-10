import { GeneratedImage_a53_services__hero_1 } from "../../components/generated-assets";

export default function VeterinaryServicesHero() {
  return (
    <section
      id="services-hero"
      aria-labelledby="services-hero-heading"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 md:px-12 md:py-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
          {/* Left copy tile */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium text-[#9a3412]">
              Veterinary services in Portland, ME
            </p>
            <h1
              id="services-hero-heading"
              className="mt-3 max-w-[17ch] text-balance text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#1a1917]"
            >
              Veterinary Care for Dogs and Cats
            </h1>
            <p className="mt-4 max-w-[38ch] text-base leading-relaxed text-[#1a1917]/80">
              From wellness exams and vaccines to dental cleanings and urgent
              care, we help you find the right visit for your pet.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Veterinary Appointment"
                data-quote-mode="book"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[#7c2a0e] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
              >
                Book an Appointment
              </button>
              <a
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9a3412] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
              >
                Contact the clinic
              </a>
            </div>
          </div>

          {/* Right photo tile */}
          <div className="relative overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-[#f2efe8]">
            <div className="aspect-[4/3] w-full">
              <GeneratedImage_a53_services__hero_1 className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
