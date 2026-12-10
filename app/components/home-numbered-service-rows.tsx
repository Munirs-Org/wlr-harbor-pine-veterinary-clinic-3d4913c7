import Link from "next/link";
import { ArrowRight } from "lucide-react";

const rows = [
  {
    title: "Wellness exams",
    description:
      "Nose-to-tail checkups for dogs and cats, with clear guidance on weight, teeth, skin and behavior.",
    href: "/veterinary-services",
  },
  {
    title: "Vaccinations",
    description:
      "Core and lifestyle vaccines on a schedule that fits your pet's age and routine.",
    href: "/veterinary-services",
  },
  {
    title: "Dental cleanings",
    description:
      "Professional cleanings and oral exams that keep breath fresh and mouths comfortable.",
    href: "/veterinary-services",
  },
  {
    title: "Spay and neuter surgery",
    description:
      "Careful surgical care with honest pre-op advice and a calm, well-monitored recovery.",
    href: "/veterinary-services",
  },
  {
    title: "Diagnostics and urgent care",
    description:
      "In-house lab work and imaging, plus same-day attention when something feels off.",
    href: "/urgent-care",
  },
];

export default function HomeNumberedServiceRows() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tabular-nums text-[#9a3412]">
            What brings you in?
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl"
          >
            Explore Veterinary Care in Portland
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-2">
          {rows.map((row, i) => (
            <li key={row.title}>
              <Link
                href={row.href}
                className="group flex min-w-0 items-start gap-6 rounded-[12px] border border-[#dcd6ca] bg-[#faf8f4] px-6 py-6 transition-colors duration-200 hover:bg-[#f2efe8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] md:items-center md:gap-10 md:px-8"
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 text-sm font-medium tabular-nums text-[#9a3412]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold tracking-tight text-[#1a1917] md:text-xl">
                    {row.title}
                  </span>
                  <span className="mt-1 block text-base font-normal leading-relaxed text-[#1a1917]/75">
                    {row.description}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 text-[#9a3412] transition-transform duration-200 group-hover:translate-x-1 md:mt-0"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
