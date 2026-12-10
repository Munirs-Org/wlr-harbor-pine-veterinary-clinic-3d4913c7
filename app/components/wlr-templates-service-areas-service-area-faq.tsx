import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do you have clinic locations in each town?",
    answer:
      "No. All visits take place at our Portland clinic. Portland, South Portland, Westbrook, and Falmouth are the communities we serve, not separate branches.",
  },
  {
    question: "Which towns are within your service area?",
    answer:
      "We welcome dogs and cats from Portland, South Portland, Westbrook, and Falmouth, Maine. If you are nearby and unsure whether we cover your neighborhood, send us a note through our contact page.",
  },
];

export default function WlrTemplatesServiceAreasServiceAreaFaq() {
  return (
    <section
      id="area-questions"
      aria-labelledby="area-questions-heading"
      className="w-full bg-[var(--color-surface-alt)] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            {/* Panel 1: coverage summary + directory link */}
            <div className="min-w-0">
              <p className="text-sm font-medium tracking-wide text-[var(--color-primary)]">
                Service coverage
              </p>
              <h2
                id="area-questions-heading"
                className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-[var(--color-foreground)]"
              >
                Areas We Serve
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-foreground)]">
                We serve Portland, South Portland, Westbrook, and Falmouth,
                Maine.
              </p>
              <p className="mt-3 text-base font-normal leading-relaxed text-[var(--color-foreground)]">
                Every appointment happens at our Portland clinic, so pets from
                all four communities receive the same team and the same standard
                of care.
              </p>
              <Link
                href="/service-areas"
                className="mt-6 inline-flex items-center gap-2 rounded-md px-1 text-base font-medium text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                View Service Areas
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Panel 2: two compact disclosure rows */}
            <div className="min-w-0">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${i}`}
                    className="border-b border-[var(--color-border)] last:border-b-0"
                  >
                    <AccordionTrigger className="text-left text-base font-medium text-[var(--color-foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base font-normal leading-relaxed text-[var(--color-foreground)]">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
