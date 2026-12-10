"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { siteConfig } from "../../site-config";

const links = [
  ["Blog", "/blog"],
  ["About", "/about"],
  ["Veterinary Services", "/veterinary-services"],
  ["Urgent Care", "/urgent-care"],
  ["First Visit", "/first-visit"],
  ["Contact", "/contact"],
] as const;
const brand = "Harbor & Pine Veterinary Clinic";
const ctaLabel = "Book an Appointment";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

type Props = { theme?: string; variant?: string; className?: string };

export default function SiteHeader({ className = "" }: Props = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className={`sticky top-0 z-50 isolate w-full [transform:translateZ(0)] border-b border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] ${className}`} onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="mx-auto flex min-h-20 max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-3 md:flex-nowrap lg:px-10">
        <Link href="/" aria-label={brand} onClick={() => setOpen(false)} className={`shrink-0 ${focus}`}>
          <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt={brand} loading="eager" decoding="sync" className="h-9 sm:h-10 w-auto max-w-[200px] object-contain" />
          <span className="sr-only">{brand}</span>
        </Link>
        <nav id="site-primary-navigation" aria-label="Primary navigation" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[65svh] flex-col overflow-y-auto border-b border-[var(--border)] bg-[var(--background)] px-6 py-4 md:static md:flex md:max-h-none md:flex-1 md:flex-row md:overflow-visible md:border-0 md:bg-transparent md:p-0 items-center flex-wrap justify-center min-w-0 gap-x-5 gap-y-1.5`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)} className={`whitespace-nowrap border-b-2 py-2 text-sm font-medium hover:text-[var(--primary)] ${pathname === href ? "border-[var(--primary)]" : "border-transparent"} ${focus}`}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex max-w-full shrink-0 items-center gap-2 md:ml-0">
          <button type="button" className={`min-h-11 shrink-0 whitespace-nowrap rounded-full bg-[var(--primary)] px-3 text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-90 lg:px-5 ${focus}`} onClick={() => {
            setOpen(false);
            window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "book", ctaLabel } }));
          }}>{ctaLabel}</button>
          <button ref={toggle} type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-primary-navigation" onClick={() => setOpen(!open)} className={`grid size-11 place-items-center rounded-md md:hidden ${focus}`}>
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
