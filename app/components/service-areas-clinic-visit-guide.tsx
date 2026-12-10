import Link from "next/link";
import Image from "next/image";

const highlights = [
  "Wellness exams and vaccinations",
  "Dental cleanings, spay and neuter surgery, and diagnostics",
  "Urgent care for dogs and cats",
];

export default function ServiceAreasClinicVisitGuide() {
  return (
    <section
      id="plan-your-portland-visit"
      aria-labelledby="plan-your-portland-visit-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center lg:gap-10">
          {/* Copy first in DOM order and on mobile */}
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#9a3412]">Visit guide</p>
            <h2
              id="plan-your-portland-visit-heading"
              className="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight tracking-tight text-[#1a1917]"
            >
              All visits take place in Portland
            </h2>
            <p className="mt-4 max-w-[60ch] text-base font-normal leading-relaxed text-[#1a1917]">
              Harbor &amp; Pine Veterinary Clinic provides small-animal care for
              dogs and cats at our Portland clinic.
            </p>

            <ul className="mt-8 divide-y divide-[#dcd6ca] border-y border-[#dcd6ca]">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-4 text-base font-normal leading-relaxed text-[#1a1917]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.55rem] h-2 w-2 shrink-0 rounded-full bg-[#9a3412]"
                  />
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/first-visit"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-[#1a1917] bg-transparent px-5 py-2.5 text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#e8e3d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
              >
                Plan Your First Visit
              </Link>
              <Link
                href="/urgent-care"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-5 py-2.5 text-sm font-medium text-[#9a3412] underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
              >
                View Urgent Care Information
              </Link>
            </div>
          </div>

          {/* Cat photo on the left half on desktop */}
          <div className="order-first min-w-0 lg:order-none">
            <div className="overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#e8e3d9]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/service-areas-clinic-visit-cat.jpg"
                  alt="A calm cat being examined during a veterinary visit at Harbor & Pine Veterinary Clinic"
                  fill
                  loading="eager"
                  decoding="sync"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
