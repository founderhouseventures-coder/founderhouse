import guides from "../../content/guides.json";

/** Newest first. Guides are appended by scripts/daily-guide.mjs in GitHub Actions. */
export type Guide = { slug: string; title: string; description: string; date: string; body: string[] };

export const allGuides = [...(guides as Guide[])].reverse().sort((a, b) => b.date.localeCompare(a.date));
export const lines = (g: Guide) => g.body.flatMap((b) => b.split("\n")).filter((l) => l.trim());
