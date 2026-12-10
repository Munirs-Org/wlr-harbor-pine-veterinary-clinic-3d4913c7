import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import { PawPrint, Stethoscope, Syringe, Scissors, ScanLine, Clock, MapPin, Phone, Check } from "lucide-react";

export type ServiceAreaData = unknown;

const detailIcons: React.ComponentType<{ className?: string; strokeWidth?: number }>[] = [
  Stethoscope,
  Syringe,
  Scissors,
  ScanLine,
  Clock,
  MapPin,
];

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const cta = view.cta;
  const sections: CptView["sections"] = Array.isArray(view.sections) ? view.sections : [];
  const faqs: CptView["faqs"] = Array.isArray(view.faqs) ? view.faqs : [];
  const relatedLinks: CptView["relatedLinks"] = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const availableServices: CptView["availableServices"] = Array.isArray(view.availableServices)
    ? view.availableServices
    : [];
  const tags: string[] = Array.isArray(view.tags) ? view.tags : [];
  const parentArea = view.parentArea;
  const parentService = view.parentService;
  const heroImageUrl: string | null = view.featuredImageUrl ?? null;
  const firstEyebrowSeed: string = view.seo?.firstH2 ?? "";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* 1 — Opening: full-bleed photograph with directional scrim */}
      <section className="relative w-full min-h-[70svh] flex items-end overflow-hidden wlr-bg-editorial-rules">
        {heroImageUrl ? (
          <img
            src={heroImageUrl}
            alt={`Companion animal care at Harbor & Pine Veterinary Clinic serving ${view.title}`}
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[var(--surface-alt)]" aria-hidden="true" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1a1917]/85 via-[#1a1917]/40 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10 pb-12 pt-24">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase text-[#9a3412]">
              <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
              Service Area
            </span>
            {tags.slice(0, 3).map((tag: string) => (
              <span
                key={tag}
                className="inline-flex rounded-full border border-white/40 px-3 py-1 text-xs text-white/90"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight text-white max-w-3xl">
            {hero?.headline || view.title}
          </h1>
          {(hero?.subheadline || "") !== "" && (
            <p className="mt-4 max-w-2xl text-base md:text-lg text-neutral-200">
              {hero?.subheadline}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={hero?.ctaLink && hero.ctaLink !== "" ? hero.ctaLink : "/contact"}
              data-open-quote={view.title}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e]"
            >
              <PawPrint className="h-4 w-4" strokeWidth={2} />
              {hero?.ctaText || "Book an Appointment"}
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              Call the Clinic
            </Link>
          </div>
        </div>
      </section>

      {/* Breadcrumb / context line */}
      {(parentService || parentArea || availableServices.length > 0) && (
        <div className="border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[var(--muted-foreground)]">
            {parentService && (
              <Link href={parentService.href} className="underline decoration-[var(--border)] underline-offset-4 hover:text-[var(--primary)]">
                {parentService.label}
              </Link>
            )}
            {parentService && parentArea && <span aria-hidden="true">/</span>}
            {parentArea && (
              <Link href={parentArea.href} className="underline decoration-[var(--border)] underline-offset-4 hover:text-[var(--primary)]">
                {parentArea.label}
              </Link>
            )}
            {availableServices.length > 0 && (
              <span className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-1">
                {availableServices.map((service: CptView["availableServices"][number]) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="inline-flex items-center gap-1.5 hover:text-[var(--primary)]"
                  >
                    <Check className="h-3.5 w-3.5 text-[var(--primary)]" strokeWidth={2.5} />
                    {service.label}
                  </Link>
                ))}
              </span>
            )}
          </div>
        </div>
      )}

      {/* 2 — Offerings: compact comparison table per section */}
      {sections.map((section: CptView["sections"][number], i: number) => {
        const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
        const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
        const stats: CptView["sections"][number]["stats"] = Array.isArray(section.stats) ? section.stats : [];
        const tableHeaders: string[] = section.table?.headers ?? [];
        const tableRows: string[][] = section.table?.rows ?? [];
        const eyebrow: string = i === 0 && firstEyebrowSeed !== "" ? firstEyebrowSeed : section.eyebrow;
        const hasTable = tableHeaders.length > 0 && tableRows.length > 0;

        return (
          <section
            key={section.id || `section-${i}`}
            id={section.id || undefined}
            className={`w-full ${i % 2 === 1 ? "bg-[var(--surface-alt)]" : "bg-[var(--background)]"} border-b border-[var(--border)]`}
          >
            <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
              <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
                <div>
                  {eyebrow !== "" && (
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)] mb-3">
                      {eyebrow}
                    </p>
                  )}
                  <h2 className="text-2xl md:text-3xl font-semibold leading-snug text-[var(--foreground)]">
                    {section.heading}
                  </h2>
                  {stats.length > 0 && (
                    <dl className="mt-8 grid grid-cols-2 gap-6">
                      {stats.map((stat: CptView["sections"][number]["stats"][number], si: number) => (
                        <div key={`stat-${si}`} className="border-l-2 border-[var(--primary)] pl-4">
                          <dt className="sr-only">{stat.label}</dt>
                          <dd className="text-2xl font-semibold text-[var(--foreground)]">{stat.value}</dd>
                          <dd className="mt-1 text-sm text-[var(--muted-foreground)]">{stat.label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
                <div>
                  {paragraphs.map((paragraph: string, pi: number) => (
                    <p key={`p-${pi}`} className="text-base leading-relaxed text-[var(--muted-foreground)] mb-4">
                      {paragraph}
                    </p>
                  ))}
                  {bullets.length > 0 && (
                    <ul className="mt-2 space-y-2.5">
                      {bullets.map((bullet: string, bi: number) => (
                        <li key={`b-${bi}`} className="flex items-start gap-2.5 text-sm text-[var(--muted-foreground)]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" strokeWidth={2.5} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {hasTable && (
                    <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--background)]">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
                            {tableHeaders.map((header: string, hi: number) => (
                              <th
                                key={`th-${hi}`}
                                scope="col"
                                className="px-4 py-3 font-semibold text-[var(--foreground)]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row: string[], ri: number) => (
                            <tr key={`tr-${ri}`} className="border-b border-[var(--border)] last:border-b-0">
                              {row.map((cell: string, ci: number) => (
                                <td
                                  key={`td-${ri}-${ci}`}
                                  className={`px-4 py-3 align-top ${ci === 0 ? "font-medium text-[var(--foreground)]" : "text-[var(--muted-foreground)]"}`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 3 — Details: hairline list of key details with small icons */}
      {relatedLinks.length > 0 && (
        <section className="w-full bg-[var(--background)] border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--foreground)]">
              Nearby Communities We Serve
            </h2>
            <ul className="mt-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {relatedLinks.map((link: CptView["relatedLinks"][number], li: number) => {
                const DetailIcon = detailIcons[li % detailIcons.length];
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-4 py-4 text-[var(--foreground)] hover:text-[var(--primary)]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--primary)]">
                        <DetailIcon className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <span className="text-base font-medium">{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="ml-auto text-sm text-[var(--muted-foreground)] transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* 4 — Questions: grid of Q/A cards, answers always visible */}
      {faqs.length > 0 && (
        <section className="w-full bg-[var(--surface-alt)] border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)] mb-3">
              Questions from Local Pet Owners
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--foreground)]">
              Answers Before Your First Visit
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {faqs.map((faq: CptView["faqs"][number], fi: number) => (
                <article
                  key={`faq-${fi}`}
                  className="flex flex-col rounded-lg border border-[var(--border)] bg-[var(--background)] p-6"
                >
                  <h3 className="text-base font-semibold leading-snug text-[var(--foreground)]">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related service areas */}
      <section className="w-full bg-[var(--background)] border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <h2 className="text-2xl md:text-3xl font-semibold text-[var(--foreground)]">
            More Service Areas from Harbor &amp; Pine
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            We bring the same standard of small-animal care to every community around our clinic.
          </p>
          <div className="mt-10">
            <DynamicPostFeed
              postTypeSlug="service-areas"
              contextual={{ currentSlug: view.slug, tags: tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* 5 — Next Step: high-contrast full-width band */}
      {cta && cta.headline !== "" && (
        <section className="w-full bg-[#1a1917] text-white">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-4xl font-semibold leading-snug text-white">
                {cta.headline}
              </h2>
              {cta.description !== "" && (
                <p className="mt-4 text-base leading-relaxed text-neutral-200">{cta.description}</p>
              )}
            </div>
            <Link
              href={cta.buttonLink && cta.buttonLink !== "" ? cta.buttonLink : "/contact"}
              data-open-quote={view.title}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--primary)] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e]"
            >
              <PawPrint className="h-4 w-4" strokeWidth={2} />
              {cta.buttonText || "Schedule a Visit"}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default ServiceAreaTemplate;
