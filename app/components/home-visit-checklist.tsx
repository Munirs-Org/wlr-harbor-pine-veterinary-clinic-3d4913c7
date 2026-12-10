import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    title: "Confirm your appointment.",
    body: "We will reach out before your visit to confirm the time and answer any quick questions.",
  },
  {
    title: "Gather your pet’s records and medication list.",
    body: "Bring any previous medical history, current medications, and vaccination records if you have them.",
  },
  {
    title: "Note recent symptoms or behavior changes.",
    body: "A short list of anything unusual, from appetite shifts to new habits, helps us examine thoroughly.",
  },
  {
    title: "Write down questions you’d like to ask.",
    body: "No question is too small. Bring your list so nothing gets forgotten during the appointment.",
  },
];

export default function HomeVisitChecklist() {
  return (
    <section
      id="visit-prep"
      aria-labelledby="visit-prep-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
          <div>
            <p className="text-sm font-medium tabular-nums text-[#9a3412]">
              04 · Before your appointment
            </p>
            <h2
              id="visit-prep-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl"
            >
              Get ready for your visit
            </h2>
            <p className="mt-4 max-w-md text-base font-normal leading-relaxed text-[#1a1917]/75">
              A little preparation helps your pet’s appointment go smoothly.
              Here is what to have on hand before you arrive.
            </p>
            <Link
              href="/first-visit"
              className="mt-6 inline-flex items-center gap-2 rounded-[8px] border border-[#dcd6ca] bg-white px-5 py-2.5 text-sm font-medium text-[#1a1917] transition-colors hover:border-[#9a3412] hover:text-[#9a3412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              Plan Your First Visit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col gap-3 border-t border-[#dcd6ca] pt-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#9a3412] text-sm font-semibold tabular-nums text-white"
                  >
                    {i + 1}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-10 bg-[#9a3412]/40"
                  />
                </div>
                <h3 className="text-base font-semibold leading-snug text-[#1a1917]">
                  {step.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-[#1a1917]/70">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
