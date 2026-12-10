import Link from "next/link";

const prepSteps = [
  "Describe what changed and when it started.",
  "Mention medications and any possible exposure to something harmful.",
  "Ask whether the clinic can see your pet and where to go if it cannot.",
];

export default function UrgentCareGuidance() {
  return (
    <section
      id="before-you-leave"
      aria-labelledby="before-you-leave-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface)] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-wide text-[#9a3412]">
            Before you leave
          </p>
          <h2
            id="before-you-leave-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl"
          >
            Before seeking urgent vet care in Portland
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[#1a1917]/80">
            If your pet is stable but suddenly ill or injured, call before
            leaving. Tell the clinic what you&rsquo;re seeing so the team can
            guide your next step.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-10 md:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="min-w-0 rounded-xl border border-[#dcd6ca] bg-[#faf8f4] p-6 md:p-8">
            <h3 className="text-lg font-semibold text-[#1a1917]">
              What to have ready when you call
            </h3>
            <ol className="mt-6 space-y-5">
              {prepSteps.map((step, i) => (
                <li key={step} className="flex min-w-0 items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#9a3412] text-sm font-semibold tabular-nums text-white"
                  >
                    {i + 1}
                  </span>
                  <span className="text-base font-normal leading-relaxed text-[#1a1917]/85">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="min-w-0 self-start rounded-xl border border-[#dcd6ca] bg-[#e8e3d9] p-6 md:p-8">
            <h3 className="text-lg font-semibold text-[#1a1917]">
              If it is an emergency
            </h3>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#1a1917]/85">
              For trouble breathing, collapse, suspected poisoning, or severe
              bleeding, do not wait for a regular appointment. Call the clinic
              right away so the team can tell you where to go and what to do on
              the way.
            </p>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#1a1917]/85">
              We welcome urgent visits from Portland, South Portland,
              Westbrook, and Falmouth, ME.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Contact the clinic
              </Link>
              <Link
                href="/veterinary-services"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-[#1a1917] bg-transparent px-5 py-2.5 text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#1a1917]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Explore services
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
