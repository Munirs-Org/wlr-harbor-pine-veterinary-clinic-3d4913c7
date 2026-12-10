import Link from "next/link";

const towns = [
  { label: "Portland, ME", href: "/service-areas/portland-me" },
  { label: "South Portland, ME", href: "/service-areas/south-portland-me" },
  { label: "Westbrook, ME", href: "/service-areas/westbrook-me" },
  { label: "Falmouth, ME", href: "/service-areas/falmouth-me" },
];

export default function HomeServiceAreaBand() {
  return (
    <section
      id="local-care"
      aria-labelledby="local-care-heading"
      className="w-full bg-[var(--color-surface-alt,#e8e3d9)] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-xl border border-[var(--color-border,#dcd6ca)] bg-[var(--color-surface,#f2efe8)] px-6 py-12 md:px-12 md:py-16">
          <div className="grid grid-cols-1 justify-items-center gap-5 text-center">
            <p className="text-sm font-medium text-[var(--color-primary,#9a3412)]">
              Service areas
            </p>
            <h2
              id="local-care-heading"
              className="text-3xl font-semibold tracking-tight text-[var(--color-foreground,#1a1917)]"
            >
              One clinic, here in Portland
            </h2>
            <p className="max-w-[60ch] text-base font-normal leading-relaxed text-[var(--color-foreground,#1a1917)]">
              We care for dogs and cats from across Greater Portland, Maine.
            </p>
            <ul className="flex flex-wrap justify-center gap-3">
              {towns.map((town) => (
                <li key={town.href}>
                  <Link
                    href={town.href}
                    className="inline-flex items-center rounded-full border border-[var(--color-border,#dcd6ca)] bg-[var(--color-background,#faf8f4)] px-4 py-2 text-sm font-medium text-[var(--color-foreground,#1a1917)] transition-colors hover:border-[var(--color-primary,#9a3412)] hover:text-[var(--color-primary,#9a3412)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#9a3412)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface,#f2efe8)]"
                  >
                    {town.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/service-areas"
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary,#9a3412)] px-5 py-3 text-sm font-semibold text-[var(--color-primary-foreground,#ffffff)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#9a3412)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface,#f2efe8)]"
            >
              View Service Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
