import type { Metadata } from "next";

export const SITE = "https://founderhouseventures.vercel.app";
/** The website service page: scope, price and questions. */
export const OFFER = "/websites";
export const PRICE = "₹14,999";
/** The studio's public business address. */
export const MAIL = "founderhouse.ventures@gmail.com";

/** Title, description, canonical and share card for one page. The path is required, so no page can point search engines at another. */
export const page = (path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata => ({
  // Search results cut titles near 65 characters, so a long one goes without the studio name.
  title: title.length > 49 ? { absolute: title } : title,
  description,
  alternates: { canonical: path },
  openGraph: { type, title, description, url: path, siteName: "Founder House Ventures", locale: "en_IN", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Founder House: software and websites for small Indian businesses" }] },
});

/** JSON-LD text that cannot close its own script tag. */
export const ld = (data: object) => JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");

export const crumbs = (...trail: [string, string][]) => ld({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })),
});

export const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
