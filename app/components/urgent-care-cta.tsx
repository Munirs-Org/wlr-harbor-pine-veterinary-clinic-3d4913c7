"use client";

import Link from "next/link";

export default function UrgentCareCta() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
      );
    }
  };

  return (
    <section
      id="confirm-availability"
      aria-labelledby="urgent-care-cta-heading"
      className="w-full bg-[var(--color-neutral-dark)] text-[var(--color-neutral-dark-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(80px,7.5vw,140px)] md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 px-0 text-center lg:px-10">
          <h2
            id="urgent-care-cta-heading"
            className="text-balance text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Call before heading to the clinic
          </h2>
          <p className="text-base font-normal leading-relaxed text-white/80">
            Confirm urgent care availability before you travel.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-neutral-dark)]"
            >
              Request an appointment
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-white/40 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-neutral-dark)]"
            >
              Contact the clinic
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
