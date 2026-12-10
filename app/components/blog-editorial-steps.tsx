import Link from "next/link";

const steps = [
  {
    title: "Read up on your pet's care",
    body: (
      <>
        Browse the guides below to understand what a wellness exam, dental
        cleaning or urgent visit involves. Each article is written by our
        Portland team for everyday pet owners.
      </>
    ),
  },
  {
    title: "Note your questions",
    body: (
      <>
        Jot down anything you want to ask the vet, from vaccination timing to
        post-surgery recovery. Bringing a short list keeps your appointment
        focused and unhurried.
      </>
    ),
  },
  {
    title: "Book your visit",
    body: (
      <>
        When you are ready, use our{" "}
        <Link
          href="/contact"
          className="underline underline-offset-4 hover:text-[#9a3412] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 rounded-sm"
        >
          contact form
        </Link>{" "}
        to request an appointment, or review{" "}
        <Link
          href="/first-visit"
          className="underline underline-offset-4 hover:text-[#9a3412] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 rounded-sm"
        >
          what to expect on a first visit
        </Link>{" "}
        before you come in.
      </>
    ),
  },
];

export default function BlogEditorialSteps() {
  return (
    <section
      id="plan-your-visit"
      aria-labelledby="plan-your-visit-heading"
      className="wlr-bg-editorial-rules bg-[#e8e3d9] text-[#1a1917] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="plan-your-visit-heading"
          className="text-balance text-3xl font-semibold tracking-tight md:text-4xl"
        >
          From reading to planning a visit
        </h2>

        <ol className="mt-10 md:mt-14">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="border-t border-[#dcd6ca] py-8 md:py-10 last:border-b"
            >
              <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 md:grid-cols-[4rem_minmax(0,1fr)] md:gap-6">
                <div
                  aria-hidden="true"
                  className="text-sm font-medium tabular-nums text-[#9a3412] pt-1"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold tracking-tight md:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-base font-normal leading-relaxed text-[#1a1917]/80">
                    {step.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
