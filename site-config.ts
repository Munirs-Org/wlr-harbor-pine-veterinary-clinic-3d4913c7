/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Harbor & Pine Veterinary Clinic",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Veterinary Services","href":"/veterinary-services"},{"label":"Urgent Care","href":"/urgent-care"},{"label":"First Visit","href":"/first-visit"},{"label":"Contact","href":"/contact"}] },
    cta: {"label":"Book an Appointment","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    headerBackground: "#faf8f4",
    navAlignment: "center",
  },
  footer: {
    siteName: "Harbor & Pine Veterinary Clinic",
    columns: [{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Portland, ME","href":"/contact?area=portland"},{"label":"South Portland, ME","href":"/contact?area=south-portland"},{"label":"Westbrook, ME","href":"/contact?area=westbrook"},{"label":"Falmouth, ME","href":"/contact?area=falmouth"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]},{"title":"Explore","links":[{"label":"Veterinary Services","href":"/veterinary-services"},{"label":"Urgent Care","href":"/urgent-care"},{"label":"First Visit","href":"/first-visit"}]}],
    footerVariants: [],
    backgroundColor: "#f2efe8",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"serviceAreas":["Portland, ME","South Portland, ME","Westbrook, ME","Falmouth, ME"]},
    legal: "© 2026 Harbor & Pine Veterinary Clinic. All rights reserved.",
  },
};
