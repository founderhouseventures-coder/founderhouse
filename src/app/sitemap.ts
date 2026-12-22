import type { MetadataRoute } from "next";
import { ventures } from "@/data/ventures";

const base = "https://founderhouseventures.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    ...["ventures", "studio", "contact"].map((p) => ({ url: `${base}/${p}`, priority: 0.8 })),
    ...ventures.map((v) => ({ url: `${base}/ventures/${v.slug}`, priority: 0.6 })),
  ];
}
