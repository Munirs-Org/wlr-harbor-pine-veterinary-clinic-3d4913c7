import Link from "next/link";
import { GeneratedImage_a53_contact__hero_1 } from "../../components/generated-assets";

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      className="wlr-bg-editorial-rules relative bg-[#faf8f4] text-[#1a1917]"
    >
      <div className="mx-auto flex min-h-[max(0px,calc(100svh-var(--site-header-height)))] w-full max-w-7xl flex-col items-center justify-start px-6 py-[clamp(80px,7.5vw,140px)] text-center md:px-12 [@media(min-width:1024px)_and_(max-height:850px)]:py-6">
        <div className="relative z-10 flex w-full flex-col items-center gap-6">
          <h1 className="max-w-[22ch] text-balance text-[clamp(1.75rem,5.8vw,3.5rem)] font-semibold leading-[1.06] tracking-tight">
            Contact Harbor &amp; Pine Veterinary Clinic
          </h1>
          <p className="max-w-[48ch] text-pretty text-base font-normal leading-relaxed text-[#1a1917]/80">
            Request a visit for your dog or cat, or find urgent care
            information if your pet needs help sooner.
          </p>
          <div className="flex flex-col items-center gap-4">
            <button
              type="button"
              data-open-quote="Veterinary Appointment"
              data-quote-mode="book"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[#9a3412] px-6 text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              Book an Appointment
            </button>
            <Link
              href="/urgent-care"
              className="inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-[#9a3412] underline decoration-[#9a3412]/40 underline-offset-4 transition-colors hover:decoration-[#9a3412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                &#10042;
              </span>
              Urgent Care
            </Link>
          </div>
        </div>

        <div className="relative z-0 mt-10 w-full max-w-[720px] overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-[#f2efe8]">
          <div className="aspect-video w-full">
            <GeneratedImage_a53_contact__hero_1 />
          </div>
        </div>
      </div>
    </section>
  );
}
