import { GeneratedImage_a53_about_editorial } from "../../components/generated-assets";

const careRows = [
  {
    title: "Preventive care",
    body: "Wellness exams, vaccinations and dental cleanings.",
  },
  {
    title: "Treatment and testing",
    body: "Spay and neuter surgery, diagnostics and urgent care.",
  },
];

export default function AboutEditorial() {
  return (
    <section
      id="clinic-story"
      aria-labelledby="clinic-story-heading"
      className="wlr-bg-editorial-rules bg-background py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#9a3412]">Our story</p>
          <h2
            id="clinic-story-heading"
            className="mt-3 text-balance text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight tracking-tight text-[#1a1917]"
          >
            About Harbor &amp; Pine Veterinary Clinic Story
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[#1a1917]/80">
            A Portland practice for dogs and cats, from routine checkups to
            urgent care.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]">
          <div className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-[#f2efe8]">
              <GeneratedImage_a53_about_editorial className="h-full w-full object-cover" />
            </div>
          </div>

          <ol className="min-w-0 divide-y divide-[#dcd6ca] border-y border-[#dcd6ca]">
            {careRows.map((row, i) => (
              <li key={row.title} className="flex gap-6 py-8 first:pt-0 last:pb-0">
                <span
                  aria-hidden="true"
                  className="shrink-0 text-lg font-semibold tabular-nums text-[#9a3412]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-snug text-[#1a1917]">
                    {row.title}
                  </h3>
                  <p className="mt-2 text-base font-normal leading-relaxed text-[#1a1917]/80">
                    {row.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
