import Link from "next/link";
import { ClipboardList, DoorOpen, MapPin } from "lucide-react";

const topics = [
  {
    icon: ClipboardList,
    title: "Preparation",
    body: "Bring any previous vet records, vaccination history and a list of current medications.",
  },
  {
    icon: DoorOpen,
    title: "Arrival",
    body: "Check in with the clinic team. Bring dogs on a leash and cats in a secure carrier.",
  },
  {
    icon: MapPin,
    title: "Directions",
    body: "The clinic serves Portland, South Portland, Westbrook and Falmouth, Maine.",
  },
];

export default function FirstVisitVisitPreparationBand() {
  return (
    <section
      id="prepare-for-your-visit"
      aria-labelledby="prepare-for-your-visit-heading"
      className="wlr-bg-editorial-rules bg-surface py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="prepare-for-your-visit-heading"
            className="text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl"
          >
            What to bring and where to go
          </h2>
        </div>

        <div className="mt-10 rounded-xl border border-border bg-background p-6 md:mt-12 md:p-10">
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {topics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <li
                  key={topic.title}
                  className={`min-w-0 ${
                    index > 0
                      ? "border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {topic.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-base font-normal leading-relaxed text-foreground/80">
                    {topic.title === "Directions" ? (
                      <>
                        The clinic serves{" "}
                        <Link
                          href="/contact"
                          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        >
                          Portland, South Portland, Westbrook and Falmouth
                        </Link>
                        , Maine.
                      </>
                    ) : (
                      topic.body
                    )}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex justify-center border-t border-border pt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
