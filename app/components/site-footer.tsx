import Link from "next/link";
import { siteConfig } from "../../site-config";

const brand = "Harbor & Pine Veterinary Clinic";
const areas = ["Portland, ME", "South Portland, ME", "Westbrook, ME", "Falmouth, ME"];
const linkStyle = "inline-block rounded-sm underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";

type FooterProps = { theme?: string; variant?: string; className?: string };

export default function SiteFooter({ className = "" }: FooterProps = {}) {
  const { contact, legal } = siteConfig.footer;
  const configuredAreas: unknown = contact?.serviceAreas;
  const areaList = Array.isArray(configuredAreas)
    ? configuredAreas
    : typeof configuredAreas === "string"
      ? configuredAreas.split(/,\s*(?=[^,]+,\s*ME\b)/i).map((area) => area.trim())
      : [];
  const columns = [
    { title: "Service Areas", links: [
      { label: "All Service Areas", href: "/service-areas" },
      ...areas.map((area) => ({
        label: areaList.find((value): value is string => value === area) ?? area,
        href: `/contact?area=${area.split(",")[0].toLowerCase().replaceAll(" ", "-")}`,
      })),
    ] },
    { title: "Company", links: [
      { label: "Home", href: "/" }, { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" },
    ] },
    { title: "Explore", links: [
      { label: "Veterinary Services", href: "/veterinary-services" },
      { label: "Urgent Care", href: "/urgent-care" }, { label: "First Visit", href: "/first-visit" },
    ] },
  ];
  const copyright = typeof legal === "string" && legal.trim()
    ? legal
    : `© 2026 ${brand}. All rights reserved.`;

  return (
    <footer className={`w-full border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground)] ${className}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-start gap-x-10 gap-y-8 py-10 md:grid-cols-2 lg:grid-cols-[minmax(220px,1.5fr)_repeat(3,minmax(150px,1fr))] lg:py-12">
          <div>
            <Link href="/" aria-label={brand} className={linkStyle}>
              <img src="/assets/brand/logo.png" alt={brand} loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
              <span className="sr-only">{brand}</span>
            </Link>
            {(contact?.address || contact?.phone || contact?.email || contact?.hours) && (
              <address className="mt-4 space-y-2 text-sm leading-relaxed not-italic [overflow-wrap:anywhere]">
                {contact?.address && <p className="whitespace-pre-line">{contact.address}</p>}
                {contact?.phone && <p><a className={linkStyle} href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a></p>}
                {contact?.email && <p><a className={linkStyle} href={`mailto:${contact.email}`}>{contact.email}</a></p>}
                {contact?.hours && <p className="whitespace-pre-line">{contact.hours}</p>}
              </address>
            )}
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-3 text-base font-semibold">{title}</h2>
              <ul className="space-y-2 text-sm leading-relaxed">
                {links.map(({ label, href }) => (
                  <li key={href}><Link href={href} className={linkStyle}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="border-t border-[var(--color-border)] py-5 text-sm leading-relaxed">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
