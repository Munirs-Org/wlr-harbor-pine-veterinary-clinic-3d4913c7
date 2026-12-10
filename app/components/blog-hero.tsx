import Link from "next/link";
import { PawPrint, Cat, Stethoscope, Plus } from "lucide-react";

const stripItems = [
  { label: "Dogs and cats", Icon: PawPrint },
  { label: "Preventive care", Icon: Cat },
  { label: "Portland, Maine", Icon: Stethoscope },
  { label: "Routine and urgent care", Icon: Plus },
];

export default function BlogHero() {
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules bg-background pt-6 pb-8 md:pt-8 md:pb-10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-x-10 md:gap-y-6">
          <div className="min-w-0">
            <h1
              id="blog-hero-heading"
              className="max-w-[24ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:max-w-none md:text-5xl"
            >
              Veterinary Clinic Blog
            </h1>
            <p className="mt-3 max-w-[58ch] text-base font-normal leading-relaxed text-foreground/80">
              Explore wellness, dental and urgent care topics for dogs and cats
              from Harbor &amp; Pine Veterinary Clinic in Portland, Maine.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <button
              type="button"
              data-open-quote="Book an Appointment"
              data-quote-mode="book"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Book an Appointment
            </button>
            <Link
              href="/contact"
              className="text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Or send us a message
            </Link>
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-border pt-6 sm:grid-cols-2 md:mt-10 md:grid-cols-4">
          {stripItems.map(({ label, Icon }) => (
            <li key={label} className="flex min-w-0 items-center gap-2.5">
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              <span className="truncate text-sm font-medium text-foreground">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
