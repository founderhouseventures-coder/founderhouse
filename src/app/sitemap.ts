import type { MetadataRoute } from "next";
import { allGuides } from "@/data/guides";
import { ventures } from "@/data/ventures";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE },
    ...["ventures", "studio", "contact", "guides", "privacy", "terms"].map((p) => ({ url: `${SITE}/${p}` })),
    ...ventures.filter((v) => v.url).map((v) => ({ url: `${SITE}/ventures/${v.slug}` })),
    ...allGuides.map((g) => ({ url: `${SITE}/guides/${g.slug}`, lastModified: g.date })),
  ];
}
