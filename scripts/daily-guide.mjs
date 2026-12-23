// Weekly content job (GitHub Actions only): asks Aether for one new guide
// and appends it to content/guides.json. Does nothing without AETHER_API_KEY.
import { readFile, writeFile } from "node:fs/promises";
import { problem } from "./guide-check.mjs";

const FILE = "content/guides.json";
const guides = JSON.parse(await readFile(FILE, "utf8"));
const today = new Date().toISOString().slice(0, 10);
if (!process.env.AETHER_API_KEY) process.exit(console.log("AETHER_API_KEY not set, skipping"));

const res = await fetch("https://aether-yrs.vercel.app/v1/chat/completions", {
  method: "POST",
  signal: AbortSignal.timeout(120_000),
  headers: { authorization: `Bearer ${process.env.AETHER_API_KEY}`, "content-type": "application/json" },
  body: JSON.stringify({
    model: "aether",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: 'You write practical guides for owners of small Indian businesses (clinics, shops, coaching centres, salons, restaurants) who are deciding whether to get a website and how to get enquiries from it. Aim each guide at one question these readers type into Google. Plain English, no hype, no invented statistics, prices, names or dates, no tax, legal or medical advice, no links, no phone numbers. At least 450 words. Return JSON {"slug","title","description","body"}: slug is kebab-case, title is 15 to 90 characters, description is 50 to 180 characters, body is 8 to 20 strings where headings start with "## ".' },
      { role: "user", content: `Date: ${today}. Existing guides, do not repeat: ${guides.map((g) => g.title).join("; ")}` },
    ],
  }),
});
if (!res.ok) throw new Error(`Aether answered ${res.status}`);
const post = JSON.parse((await res.json()).choices[0].message.content);
const why = problem(post, guides);
if (why) throw new Error(`Guide rejected: ${why}`);
guides.push({ slug: post.slug, title: post.title, description: post.description, date: today, body: post.body });
await writeFile(FILE, JSON.stringify(guides, null, 2) + "\n");
console.log("added:", post.title);
