import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Wellness exams",
    description:
      "Review your pet’s health and bring up changes you’ve noticed at home.",
  },
  {
    title: "Vaccinations",
    description: "Discuss which vaccines are appropriate for your pet.",
  },
  {
    title: "Dental cleanings",
    description:
      "Ask about your pet’s oral health and whether a cleaning is recommended.",
  },
  {
    title: "Spay and neuter surgery",
    description:
      "Talk through timing and what to expect before and after surgery.",
  },
  {
    title: "Diagnostics",
    description:
      "Ask about testing when an exam alone doesn’t explain a change in your pet’s health.",
  },
];

export default function VeterinaryServicesNumberedServiceDirectory() {
  return (
    <section
      id="service-directory"
      aria-labelledby="service-directory-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(80px,7.5vw,140px)] text-[#1a1917]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="text-sm font-medium tabular-nums text-[#9a3412]">
              Care for dogs and cats
            </p>
            <h2
              id="service-directory-heading"
              className="mt-3 text-balance text-[clamp(1.875rem,3.2vw,3rem)] font-semibold leading-tight"
            >
              Explore Veterinary Services in Portland, ME
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed">
              Find preventive care, planned procedures and help when a new
              concern comes up.
            </p>
          </div>

          <ol className="min-w-0 border-t border-[#dcd6ca]">
            {services.map((service, index) => (
              <li
                key={service.title}
                className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-b border-[#dcd6ca] py-6 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className="text-sm font-medium tabular-nums text-[#9a3412]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </li>
            ))}

            <li className="border-b border-[#dcd6ca]">
              <Link
                href="/urgent-care"
                aria-labelledby="urgent-care-row-title"
                className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 py-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8] sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className="text-sm font-medium tabular-nums text-[#9a3412]"
                >
                  06
                </span>
                <div className="min-w-0">
                  <h3
                    id="urgent-care-row-title"
                    className="text-lg font-semibold leading-snug"
                  >
                    Urgent care
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed">
                    Visit our urgent care page for guidance on your next step.
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#9a3412] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
