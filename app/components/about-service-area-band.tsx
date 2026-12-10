import Link from "next/link";

const communities = [
  { name: "Portland, ME", href: "/service-areas/portland-me" },
  { name: "South Portland, ME", href: "/service-areas/south-portland-me" },
  { name: "Westbrook, ME", href: "/service-areas/westbrook-me" },
  { name: "Falmouth, ME", href: "/service-areas/falmouth-me" },
];

export default function AboutServiceAreaBand() {
  return (
    <section
      id="communities-served"
      aria-labelledby="communities-served-heading"
      className="py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[14px] border border-[#dcd6ca] bg-[#e8e3d9] px-6 py-10 md:px-12 md:py-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-8">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#9a3412]">Service area</p>
              <h2
                id="communities-served-heading"
                className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#1a1917]"
              >
                Communities we serve
              </h2>
              <p className="mt-4 max-w-[45ch] text-base font-normal leading-relaxed text-[#1a1917]">
                All visits take place at our Portland clinic, welcoming dogs and
                cats from the neighborhoods around Casco Bay.
              </p>
              <Link
                href="/service-areas"
                className="mt-6 inline-flex items-center gap-1.5 text-base font-medium text-[#9a3412] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
              >
                View Service Areas
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {communities.map((c) => (
                <li key={c.name} className="flex min-w-0 items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#9a3412]"
                  />
                  <span className="text-base font-normal leading-relaxed text-[#1a1917]">
                    {c.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
