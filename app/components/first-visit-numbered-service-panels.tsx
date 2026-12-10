import Link from "next/link";
import { Stethoscope, Syringe, Sparkles, HeartPulse } from "lucide-react";

type Panel = {
  index: string;
  title: string;
  body: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const panels: Panel[] = [
  {
    index: "01",
    title: "Wellness exams",
    body: "A nose-to-tail checkup that establishes a baseline for your dog or cat and catches small changes early.",
    href: "/veterinary-services",
    icon: Stethoscope,
  },
  {
    index: "02",
    title: "Vaccinations",
    body: "Core vaccines tailored to your pet's age and lifestyle, reviewed during a calm, unhurried appointment.",
    href: "/veterinary-services",
    icon: Syringe,
  },
  {
    index: "03",
    title: "Dental cleanings",
    body: "Professional cleanings and oral exams that keep teeth healthy and breath fresh as the years go by.",
    href: "/veterinary-services",
    icon: Sparkles,
  },
  {
    index: "04",
    title: "Spay and neuter surgery",
    body: "Routine surgery with careful monitoring, clear recovery instructions, and a follow-up plan before you leave.",
    href: "/veterinary-services",
    icon: HeartPulse,
  },
];

function PanelVisual({ Icon }: { Icon: Panel["icon"] }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#e8e3d9]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#f2efe8] via-[#e8e3d9] to-[#dcd6ca]" aria-hidden />
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon className="h-14 w-14 text-[#9a3412]" aria-hidden />
      </div>
    </div>
  );
}

export default function FirstVisitNumberedServicePanels() {
  return (
    <section
      id="reasons-for-your-visit"
      aria-labelledby="reasons-for-your-visit-heading"
      className="bg-[#faf8f4] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="reasons-for-your-visit-heading"
            className="text-3xl font-semibold leading-tight tracking-tight text-[#1a1917] md:text-4xl"
          >
            What are you coming in for?
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[#1a1917]/80">
            From a first checkup to routine surgery, each visit starts with the same
            unhurried conversation about your pet.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {panels.map((panel, i) => {
            const photoFirst = i % 2 === 0;
            const Icon = panel.icon;
            return (
              <Link
                key={panel.index}
                href={panel.href}
                aria-labelledby={`panel-title-${panel.index}`}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-white p-6 transition-opacity focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] hover:opacity-95 md:flex-row md:items-center md:gap-6 md:p-8"
              >
                {photoFirst && (
                  <div className="mb-6 w-full md:mb-0 md:w-2/5 md:shrink-0">
                    <PanelVisual Icon={Icon} />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium tabular-nums text-[#9a3412]">
                    {panel.index}
                  </p>
                  <h3
                    id={`panel-title-${panel.index}`}
                    className="mt-2 text-xl font-semibold leading-snug tracking-tight text-[#1a1917] underline-offset-4 group-hover:underline group-focus-visible:underline"
                  >
                    {panel.title}
                  </h3>
                  <p className="mt-3 text-base font-normal leading-relaxed text-[#1a1917]/80">
                    {panel.body}
                  </p>
                </div>
                {!photoFirst && (
                  <div className="mt-6 w-full md:mt-0 md:w-2/5 md:shrink-0">
                    <PanelVisual Icon={Icon} />
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
