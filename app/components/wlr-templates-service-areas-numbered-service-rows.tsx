import Link from "next/link";

const rows = [
  {
    label: "Wellness",
    title: "Wellness exams and vaccinations",
    href: "/service-areas/portland-me",
    description:
      "Routine checkups, vaccines, and preventive care plans for dogs and cats across Portland, ME.",
  },
  {
    label: "Treatment",
    title: "Dental cleanings and diagnostics",
    href: "/service-areas/south-portland-me",
    description:
      "Dental cleanings, in-house diagnostics, and treatment for pets in South Portland, ME.",
  },
  {
    label: "Urgent care",
    title: "Surgery and urgent concerns",
    href: "/service-areas/westbrook-me",
    description:
      "Spay and neuter surgery plus same-day attention for urgent concerns in Westbrook, ME and Falmouth, ME.",
  },
];

export default function WlrTemplatesServiceAreasNumberedServiceRows() {
  return (
    <section
      id="area-services"
      aria-labelledby="area-services-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8">
          <div>
            <p className="text-sm font-medium tracking-wide text-[#9a3412]">
              Veterinary services
            </p>
            <h2
              id="area-services-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#1a1917]"
            >
              Care for Dogs and Cats
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#1a1917]/80">
              Explore routine care, treatment, and urgent care. Every visit
              takes place at our Portland clinic, serving the surrounding
              communities.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-6">
            {rows.map((row, index) => (
              <li key={row.href}>
                <Link
                  href={row.href}
                  className="group block rounded-xl border border-[#dcd6ca] bg-[#faf8f4] p-6 transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:outline-none"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      aria-hidden="true"
                      className="tabular-nums text-sm font-medium text-[#9a3412]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium tracking-wide text-[#9a3412]">
                        {row.label}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold leading-snug text-[#1a1917] underline-offset-4 group-hover:underline group-focus-visible:underline">
                        {row.title}
                      </h3>
                      <p className="mt-2 text-base font-normal leading-relaxed text-[#1a1917]/80">
                        {row.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
