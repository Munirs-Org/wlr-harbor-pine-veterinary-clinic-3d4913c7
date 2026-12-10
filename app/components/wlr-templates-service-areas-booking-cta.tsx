import Link from "next/link";

export default function WlrTemplatesServiceAreasBookingCta() {
  return (
    <section
      id="area-booking"
      aria-labelledby="area-booking-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(80px,7.5vw,140px)] md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="area-booking-heading"
            className="text-balance text-3xl font-semibold leading-tight tracking-tight"
          >
            Ready to Book a Visit?
          </h2>
          <p className="max-w-[52ch] text-pretty text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
            Request an appointment for your dog or cat.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote
              data-open-quote-mode="book"
              className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary-foreground)] px-6 py-3 text-sm font-semibold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an Appointment
            </button>
            <Link
              href="/urgent-care"
              className="inline-flex items-center justify-center rounded-[8px] border border-[var(--primary-foreground)]/60 px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Urgent Care Information
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
