import Link from "next/link";
import { Sparkles } from "lucide-react";
import { GeneratedImage_a53_service_areas__hero_1 } from "../../components/generated-assets";

export default function ServiceAreasHero() {
  return (
    <section
      aria-labelledby="service-areas-hero-heading"
      className="wlr-bg-editorial-rules bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 pt-6 pb-10 md:px-12 lg:pt-6 lg:pb-8 lg:min-h-[calc(100svh-var(--site-header-height))] flex items-center">
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] items-center lg:gap-4">
          <div className="min-w-0 rounded-xl border border-border bg-surface p-6 md:p-8">
            <p className="text-sm font-medium text-primary">Service areas</p>
            <h1
              id="service-areas-hero-heading"
              className="mt-3 max-w-[20ch] text-[clamp(2rem,3.65vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-foreground"
            >
              Veterinary Clinic Service Areas
            </h1>
            <p className="mt-4 max-w-[38ch] text-lg font-normal leading-relaxed text-foreground/80">
              We care for dogs and cats from Greater Portland at our Portland,
              Maine clinic.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button
                type="button"
                data-open-quote="Book an Appointment"
                data-quote-mode="book"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book an Appointment
              </button>
              <Link
                href="/veterinary-services"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded"
              >
                <Sparkles aria-hidden="true" className="h-4 w-4 text-primary" />
                Explore Veterinary Services
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface-alt">
              <GeneratedImage_a53_service_areas__hero_1 className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
