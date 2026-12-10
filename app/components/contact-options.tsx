import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GeneratedImage_a53_contact_contact_options } from "../../components/generated-assets";

const rows = [
  {
    label: "Explore veterinary services",
    description: "Wellness exams, vaccinations, dental care, surgery and diagnostics for dogs and cats.",
    href: "/veterinary-services",
  },
  {
    label: "Plan your pet's first visit",
    description: "What to bring, where to go and how to book a first appointment at the clinic.",
    href: "/first-visit",
  },
];

export default function ContactOptions() {
  return (
    <section
      id="contact-options"
      aria-labelledby="contact-options-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="contact-options-heading"
          className="col-span-full text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
        >
          Contact Harbor &amp; Pine Veterinary Clinic Directly
        </h2>
        <p className="mt-4 max-w-xl text-base font-normal leading-relaxed text-foreground/80">
          Use the form below for non-urgent questions about care for your dog or cat.
        </p>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#e8e3d9]">
            <GeneratedImage_a53_contact_contact_options className="h-full w-full object-cover" />
          </div>

          <ul className="flex flex-col gap-4">
            {rows.map((row, i) => (
              <li key={row.href}>
                <Link
                  href={row.href}
                  className="group flex items-start gap-5 rounded-lg border border-[#dcd6ca] bg-background p-6 outline-none transition-colors duration-200 hover:border-[#9a3412]/50 focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 text-sm font-medium tabular-nums text-[#9a3412]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold text-foreground">
                      {row.label}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-foreground/70">
                      {row.description}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-1 h-5 w-5 shrink-0 text-[#9a3412] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
