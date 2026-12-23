import type { MetadataRoute } from "next";
import { allGuides } from "@/data/guides";
import { ventures } from "@/data/ventures";

const base = "https://founderhouseventures.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    ...["ventures", "studio", "contact", "guides", "privacy", "terms"].map((p) => ({ url: `${base}/${p}`, priority: 0.8 })),
    ...ventures.map((v) => ({ url: `${base}/ventures/${v.slug}`, priority: 0.6 })),
    ...allGuides.map((g) => ({ url: `${base}/guides/${g.slug}`, lastModified: g.date, priority: 0.5 })),
  ];
}
