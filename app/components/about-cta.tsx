"use client";

import Link from "next/link";

export default function AboutCta() {
  return (
    <section
      id="plan-your-visit"
      aria-labelledby="plan-your-visit-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
      style={{ paddingBlock: "clamp(80px, 7.5vw, 140px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <h2
              id="plan-your-visit-heading"
              className="text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight"
            >
              Planning your pet&rsquo;s next visit?
            </h2>
            <p className="mt-3 max-w-prose text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
              Request an appointment for your dog or cat.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <button
              type="button"
              data-open-quote
              onDoubleClick={undefined}
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
                  );
                }
              }}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 text-sm font-semibold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an Appointment
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)]/60 px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact the Clinic
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
