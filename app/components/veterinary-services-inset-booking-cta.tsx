import Link from "next/link";

export default function VeterinaryServicesInsetBookingCta() {
  return (
    <section
      id="book-next-visit"
      aria-labelledby="book-next-visit-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
      style={{ paddingTop: "clamp(80px, 7.5vw, 140px)", paddingBottom: "clamp(80px, 7.5vw, 140px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-5 text-center">
          <h2
            id="book-next-visit-heading"
            className="text-balance text-[clamp(1.875rem,3.2vw,3rem)] font-semibold leading-tight"
          >
            Book Your Pet’s Next Visit
          </h2>
          <p className="max-w-[46ch] text-base font-normal leading-relaxed">
            Tell us what your dog or cat needs when you request an appointment.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote
              data-open-quote-mode="book"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary-foreground)] px-6 text-base font-semibold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an Appointment
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--primary-foreground)] px-6 text-base font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact the Clinic
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
