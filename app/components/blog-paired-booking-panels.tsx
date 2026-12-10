"use client";

import Link from "next/link";

export default function BlogPairedBookingPanels() {
  const openBooking = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
  };

  return (
    <section
      id="booking-help"
      aria-labelledby="booking-help-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(80px,7.5vw,140px)] md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-stretch">
          <div className="min-w-0 rounded-xl border border-white/25 bg-white/5 p-8 md:p-10">
            <p className="text-sm font-medium text-white/80">
              Booking help
            </p>
            <h2
              id="booking-help-heading"
              className="mt-2 text-balance text-3xl font-semibold tracking-tight text-white"
            >
              Have a question about booking?
            </h2>
            <p className="mt-4 max-w-[48ch] text-base font-normal leading-relaxed text-white/85">
              Request a visit for your dog or cat, or contact the clinic for
              help choosing an appointment.
            </p>
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-4 rounded-xl bg-white p-8 text-[var(--foreground)] md:p-10">
            <button
              type="button"
              onClick={openBooking}
              data-open-quote
              className="w-full rounded-lg bg-[var(--primary)] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              Book an Appointment
            </button>
            <Link
              href="/contact"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-6 py-3 text-center text-base font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              Contact the Clinic
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
