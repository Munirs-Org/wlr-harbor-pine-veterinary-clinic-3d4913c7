import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const links = [
  {
    href: "/first-visit",
    title: "First visit",
    body: "Find out how to prepare for your first appointment.",
  },
  {
    href: "/urgent-care",
    title: "Urgent concern",
    body: "See where to start if your pet needs prompt attention.",
  },
];

export default function VeterinaryServicesVisitGuidancePair() {
  return (
    <section
      id="visit-guidance"
      aria-labelledby="visit-guidance-heading"
      className="w-full bg-[#e8e3d9] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center gap-8 lg:gap-12">
          {/* Left: generous cat exam photograph, noninteractive */}
          <div className="min-w-0 overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-[#f2efe8]">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/cat-exam.jpg"
                alt="A veterinarian gently examining a calm cat during an appointment"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="sync"
                priority
              />
            </div>
          </div>

          {/* Right: inset information panel with two stacked whole-card links */}
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#9a3412]">
              Planning your visit
            </p>
            <h2
              id="visit-guidance-heading"
              className="mt-3 text-balance text-[clamp(1.875rem,3.2vw,3rem)] leading-tight font-semibold text-[#1a1917]"
            >
              Routine Visits and Urgent Concerns
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#1a1917]">
              Choose the next step that fits your pet&rsquo;s needs.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block rounded-[12px] border border-[#dcd6ca] bg-[#faf8f4] p-6 transition-colors duration-200 hover:border-[#9a3412] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9] focus-visible:outline-none motion-reduce:transition-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-[#1a1917]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-[#1a1917]">
                        {item.body}
                      </p>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 h-5 w-5 shrink-0 text-[#9a3412] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
