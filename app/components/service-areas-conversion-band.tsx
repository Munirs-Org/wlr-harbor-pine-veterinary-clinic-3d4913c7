"use client";

import Link from "next/link";

export default function ServiceAreasConversionBand() {
  return (
    <section
      aria-labelledby="service-areas-conversion-heading"
      className="py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[14px] bg-[var(--primary)] px-6 py-12 md:px-14 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-[var(--primary-foreground)]/80">
              Harbor &amp; Pine Veterinary Clinic
            </p>
            <h2
              id="service-areas-conversion-heading"
              className="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight tracking-tight text-[var(--primary-foreground)]"
            >
              Visit our Portland clinic
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--primary-foreground)]/85">
              Request an appointment for your dog or cat, or get directions
              before you leave.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            <button
              type="button"
              data-open-quote
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", {
                      detail: { mode: "book" },
                    })
                  );
                }
              }}
              className="flex min-h-[64px] w-full min-w-0 items-center justify-center rounded-[8px] bg-[var(--primary-foreground)] px-6 py-4 text-base font-semibold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an Appointment
            </button>
            <Link
              href="/contact"
              className="flex min-h-[64px] w-full min-w-0 items-center justify-center rounded-[8px] border border-[var(--primary-foreground)]/60 px-6 py-4 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
