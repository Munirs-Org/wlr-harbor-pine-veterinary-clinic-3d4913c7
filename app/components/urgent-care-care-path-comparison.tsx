import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

type CarePath = {
  number: string;
  label: string;
  guidance: string;
  href?: string;
  linkLabel?: string;
};

const carePaths: CarePath[] = [
  {
    number: "01",
    label: "Routine visit",
    guidance:
      "Wellness exams, vaccinations, dental cleanings and other planned care. Book ahead and we will find a time that fits your week.",
    href: "/veterinary-services",
    linkLabel: "Explore routine services",
  },
  {
    number: "02",
    label: "Urgent concern",
    guidance:
      "Sudden limping, vomiting, an ear infection or a cut that will not settle. Call us and we will work you in as soon as we can.",
    href: "/contact",
    linkLabel: "Contact the clinic",
  },
  {
    number: "03",
    label: "Emergency",
    guidance:
      "For life-threatening situations such as difficulty breathing, collapse, poisoning or severe bleeding, go directly to a 24-hour emergency animal hospital. We are not an emergency hospital and do not offer walk-in care.",
  },
];

export default function UrgentCareCarePathComparison() {
  return (
    <section
      id="care-paths"
      aria-labelledby="care-paths-heading"
      className="w-full bg-[#e8e3d9] py-[clamp(80px,7.5vw,140px)] text-[#1a1917]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tabular-nums text-[#9a3412]">
            Choosing a next step
          </p>
          <h2
            id="care-paths-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Routine visit, urgent care, or emergency?
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[#1a1917]/80">
            Use these examples to choose a next step. They are not a diagnosis.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4">
          {carePaths.map((path) => {
            const inner = (
              <>
                <span
                  aria-hidden="true"
                  className="text-sm font-medium tabular-nums text-[#9a3412]"
                >
                  {path.number}
                </span>
                <div className="min-w-0 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start lg:gap-10">
                  <h3 className="text-balance text-xl font-semibold tracking-tight md:text-2xl">
                    {path.label}
                  </h3>
                  <div className="mt-3 min-w-0 lg:mt-0">
                    <p className="text-base font-normal leading-relaxed text-[#1a1917]/80">
                      {path.guidance}
                    </p>
                    {path.href ? (
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#9a3412]">
                        {path.linkLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#1a1917]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Call a 24-hour emergency animal hospital first
                      </span>
                    )}
                  </div>
                </div>
              </>
            );

            const sharedClasses =
              "block rounded-xl border border-[#dcd6ca] bg-[#faf8f4] p-6 md:p-8 transition-colors duration-200";

            return path.href ? (
              <Link
                key={path.number}
                href={path.href}
                className={`${sharedClasses} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9] hover:border-[#9a3412]/40`}
              >
                {inner}
              </Link>
            ) : (
              <div
                key={path.number}
                className={`${sharedClasses} border-[#1a1917]/25 bg-[#1a1917] text-white`}
              >
                <span
                  aria-hidden="true"
                  className="text-sm font-medium tabular-nums text-[#e8b39a]"
                >
                  {path.number}
                </span>
                <div className="min-w-0 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start lg:gap-10">
                  <h3 className="text-balance text-xl font-semibold tracking-tight text-white md:text-2xl">
                    {path.label}
                  </h3>
                  <div className="mt-3 min-w-0 lg:mt-0">
                    <p className="text-base font-normal leading-relaxed text-white/80">
                      {path.guidance}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call a 24-hour emergency animal hospital first
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
