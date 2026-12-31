import type { MetadataRoute } from "next";
import { allGuides } from "@/data/guides";
import { trades } from "@/data/trades";
import { featured } from "@/data/ventures";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE },
    ...["websites", "four", "ventures", "studio", "contact", "guides", "privacy", "terms"].map((p) => ({ url: `${SITE}/${p}` })),
    ...trades.flatMap((t) => [`cards/${t.slug}`, `four/${t.slug}`]).map((p) => ({ url: `${SITE}/${p}` })),
    ...featured.map((v) => ({ url: `${SITE}/ventures/${v.slug}` })),
    ...allGuides.map((g) => ({ url: `${SITE}/guides/${g.slug}`, lastModified: g.date })),
  ];
}
