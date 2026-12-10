import Link from "next/link";
import { Check } from "lucide-react";

type Props = {
  areaName?: string;
};

export default function WlrTemplatesServiceAreasHero({ areaName }: Props) {
  const allowed = ["Portland, ME", "South Portland, ME", "Westbrook, ME", "Falmouth, ME"];
  const area = areaName && allowed.includes(areaName) ? areaName : "Portland, ME";

  return (
    <section
      id="area-hero"
      className="wlr-bg-studio-glow w-full bg-[#faf8f4] text-[#1a1917]"
      aria-labelledby="area-hero-heading"
    >
      <div
        className="mx-auto flex min-h-[calc(100svh-var(--site-header-space,0px))] w-full max-w-7xl flex-col justify-center px-6 py-[clamp(80px,7.5vw,140px)] md:px-12"
      >
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {/* Copy panel */}
          <div className="min-w-0">
            <p className="mb-4 text-sm font-medium tracking-wide text-[#9a3412]">
              Harbor &amp; Pine Veterinary Clinic
            </p>
            <h1
              id="area-hero-heading"
              className="max-w-[22ch] text-balance text-[clamp(1.875rem,4vw,3.5rem)] font-semibold leading-tight tracking-tight text-[#1a1917]"
            >
              Veterinary Care for {area}
            </h1>
            <p className="mt-5 max-w-[52ch] text-pretty text-base font-normal leading-relaxed text-[#1a1917]/80">
              Wellness exams, dental care, surgery, diagnostics, and urgent care for dogs and cats.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Veterinary appointment"
                data-quote-mode="book"
                aria-haspopup="dialog"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] focus-visible:outline-none"
              >
                Book an Appointment
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[8px] border border-[#dcd6ca] bg-white px-6 py-3 text-sm font-medium text-[#1a1917] transition-colors hover:border-[#9a3412] hover:text-[#9a3412] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] focus-visible:outline-none"
              >
                Contact the Clinic
              </Link>
            </div>
            <p className="mt-4 text-sm text-[#1a1917]/60">
              Prefer to reach us directly? Our{" "}
              <Link href="/contact" className="underline underline-offset-4 hover:text-[#9a3412]">
                contact page
              </Link>{" "}
              has everything you need.
            </p>
          </div>

          {/* Companion panel: care highlights */}
          <aside
            aria-label="Care highlights"
            className="min-w-0 rounded-[12px] border border-[#dcd6ca] bg-[#f2efe8] p-6 md:p-8"
          >
            <h2 className="text-sm font-semibold tracking-wide text-[#1a1917]">
              Care highlights
            </h2>
            <ul className="mt-5 space-y-5">
              {["Care for dogs and cats", "Routine and urgent visits"].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#9a3412]"
                  />
                  <span className="text-sm font-medium leading-relaxed text-[#1a1917]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-[#dcd6ca] pt-5">
              <p className="flex items-start gap-2 text-sm leading-relaxed text-[#1a1917]/70">
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]" />
                Serving Portland, South Portland, Westbrook, and Falmouth from our Portland clinic.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
