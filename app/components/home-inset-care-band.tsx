import Link from "next/link";
import { GeneratedImage_a53_home_inset_care_band } from "../../components/generated-assets";

export default function HomeInsetCareBand() {
  return (
    <section
      id="dogs-and-cats"
      aria-labelledby="dogs-and-cats-heading"
      className="w-full bg-[#faf8f4] py-[clamp(80px,7.5vw,140px)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="overflow-hidden rounded-[14px] border border-[#dcd6ca] bg-[#e8e3d9]">
          <div className="mx-auto max-w-7xl px-6 py-[clamp(48px,5vw,88px)] md:px-12">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
              {/* Copy first on mobile in both visual and reading order */}
              <div className="order-1 lg:order-2">
                <p className="text-sm font-medium text-[#9a3412]">
                  Wellness and urgent care
                </p>
                <h2
                  id="dogs-and-cats-heading"
                  className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl"
                >
                  Care for dogs and cats
                </h2>
                <p className="mt-4 max-w-[40ch] text-base font-normal leading-relaxed text-[#1a1917]">
                  Visit our Portland clinic for wellness exams and vaccinations,
                  or explore your options when your pet is sick or injured.
                </p>
                <div className="mt-8">
                  <Link
                    href="/urgent-care"
                    className="inline-flex items-center gap-2 rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
                  >
                    Explore Urgent Care
                  </Link>
                </div>
              </div>
              {/* Substantial cat exam photograph on the left (desktop) */}
              <div className="order-2 lg:order-1">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-[#f2efe8]">
                  <GeneratedImage_a53_home_inset_care_band className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
