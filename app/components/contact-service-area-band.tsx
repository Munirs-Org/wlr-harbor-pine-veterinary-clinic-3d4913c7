import Link from "next/link";

export default function ContactServiceAreaBand() {
  return (
    <section
      id="nearby-communities"
      aria-labelledby="nearby-communities-heading"
      className="w-full bg-[var(--primary)] py-[clamp(80px,7.5vw,140px)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-6 md:px-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-10">
        <div className="min-w-0">
          <h2
            id="nearby-communities-heading"
            className="text-balance text-2xl font-semibold tracking-tight"
          >
            Visiting from nearby?
          </h2>
          <p className="mt-3 max-w-prose text-base font-normal leading-relaxed text-[var(--primary-foreground)]/90">
            We care for dogs and cats from Portland, South Portland, Westbrook,
            and Falmouth, Maine.
          </p>
        </div>
        <div className="flex min-w-0 items-center">
          <Link
            href="/service-areas"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
