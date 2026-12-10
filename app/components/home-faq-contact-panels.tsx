import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What should I bring to my pet's first appointment?",
    a: "Bring any previous medical records or vaccination history you have, a list of current medications, and your pet's favorite treats. If your pet is anxious in the waiting room, let our team know when you arrive and we will help you settle in comfortably.",
  },
  {
    q: "How do I know if my pet's issue is urgent?",
    a: "Difficulty breathing, repeated vomiting, sudden collapse, suspected poisoning, or visible pain all warrant a call right away. When in doubt, contact us and describe what you are seeing so we can advise the next step.",
  },
  {
    q: "Do you see cats as well as dogs?",
    a: "Yes. Our clinic is a small-animal practice caring for both dogs and cats, from routine wellness exams and vaccinations to dental cleanings and spay and neuter surgery.",
  },
  {
    q: "How far in advance should I book a wellness exam?",
    a: "Wellness visits are usually easy to schedule within the same week. For puppy and kitten vaccine series or dental cleanings, booking a little earlier helps us reserve the right amount of time for your pet.",
  },
  {
    q: "Which areas does the clinic serve?",
    a: "We welcome pets and their families from Portland, ME, South Portland, ME, Westbrook, ME, and Falmouth, ME. All visits take place at our Portland clinic.",
  },
];

export default function HomeFaqContactPanels() {
  return (
    <section
      id="visit-questions"
      aria-labelledby="visit-questions-heading"
      className="bg-background py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid items-start grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          {/* Outlined FAQ panel */}
          <div className="rounded-xl border border-border bg-background p-6 md:p-10">
            <p className="text-sm font-medium text-primary">Before you visit</p>
            <h2
              id="visit-questions-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
            >
              Common questions from pet owners
            </h2>
            <p className="mt-3 max-w-[65ch] text-base font-normal leading-relaxed text-foreground/80">
              A quick look at what to expect, what to bring, and when to reach
              out before your appointment.
            </p>
            <Accordion type="single" collapsible className="mt-8">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-border"
                >
                  <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline focus-visible:ring-2 focus-visible:ring-primary">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base font-normal leading-relaxed text-foreground/80">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Warm neutral visit panel */}
          <div className="rounded-xl bg-surface p-6 md:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              Ready to plan a visit?
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-foreground/80">
              Tell us a little about your pet and what you need, and our team
              will help you find a time that works.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                data-open-quote="Veterinary Visit"
                data-quote-mode="book"
                className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Request a visit
              </button>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-lg border border-border bg-background px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Contact the clinic
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
