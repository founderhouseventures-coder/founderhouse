// Daily content job (GitHub Actions only): asks Aether for one new guide
// and appends it to content/guides.json. Does nothing without AETHER_API_KEY.
import { readFile, writeFile } from "node:fs/promises";

const FILE = "content/guides.json";
const guides = JSON.parse(await readFile(FILE, "utf8"));
const today = new Date().toISOString().slice(0, 10);
if (!process.env.AETHER_API_KEY) process.exit(console.log("AETHER_API_KEY not set, skipping"));

const res = await fetch("https://aether-yrs.vercel.app/v1/chat/completions", {
  method: "POST",
  headers: { authorization: `Bearer ${process.env.AETHER_API_KEY}`, "content-type": "application/json" },
  body: JSON.stringify({
    model: "aether",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: 'You write short, practical guides for first-time Indian founders building small software products: validating an idea, pricing in INR, finding first customers, building an MVP cheaply, launching on a budget, when to use open source. Aim each guide at one question these readers type into Google. Plain English, no hype, no invented statistics, prices or dates. Return JSON {"slug","title","description","body"}: slug is kebab-case, body is 6 to 10 strings where headings start with "## ".' },
      { role: "user", content: `Date: ${today}. Existing guides, do not repeat: ${guides.map((g) => g.title).join("; ")}` },
    ],
  }),
});
const post = JSON.parse((await res.json()).choices?.[0]?.message?.content ?? "{}");
const valid = /^[a-z0-9-]{3,80}$/.test(post.slug ?? "") && post.title && post.description
  && Array.isArray(post.body) && post.body.length >= 4 && !guides.some((g) => g.slug === post.slug);
if (!valid) process.exit(console.log("no valid guide returned"));
guides.push({ slug: post.slug, title: String(post.title), description: String(post.description), date: today, body: post.body.map(String) });
await writeFile(FILE, JSON.stringify(guides, null, 2) + "\n");
console.log("added:", post.title);
