import Link from "next/link";

export default function FirstVisitBookingCta() {
  return (
    <section
      id="book-your-first-visit"
      aria-labelledby="first-visit-booking-heading"
      className="w-full bg-[var(--primary)] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-4 text-center">
          <h2
            id="first-visit-booking-heading"
            className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl"
          >
            Ready to book your first visit?
          </h2>
          <p className="max-w-xl text-base font-normal leading-relaxed text-white/90">
            Request an appointment for your dog or cat.
          </p>
          <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row">
            <button
              type="button"
              data-open-quote
              className="inline-flex items-center justify-center rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--primary)] transition-transform duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book an appointment
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[8px] border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact the clinic
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
