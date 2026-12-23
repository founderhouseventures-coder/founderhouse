import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { problem } from "../../scripts/guide-check.mjs";

type Guide = { slug: string; title: string; description: string; date: string; body: string[] };
const guides: Guide[] = JSON.parse(readFileSync("content/guides.json", "utf8"));
const good = { slug: "a-new-guide", title: "A perfectly good guide title", description: "A description that is long enough to be useful in a search result.", body: Array.from({ length: 8 }, () => "word ".repeat(45).trim()) };

test("published guides pass the check and have real dates", () => {
  for (const g of guides) {
    assert.equal(problem(g, guides.filter((x) => x !== g)), "", g.slug);
    assert.match(g.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(g.date)), g.slug);
  }
});

test("the check accepts a good guide and rejects bad ones", () => {
  assert.equal(problem(good, []), "");
  const bad: [string, unknown][] = [
    ["empty", null], ["object body item", { ...good, body: [...good.body, { a: 1 }] }], ["empty body item", { ...good, body: [...good.body, ""] }],
    ["short", { ...good, body: Array(8).fill("too short") }], ["slug", { ...good, slug: "../x" }], ["long title", { ...good, title: "x".repeat(200) }],
    ["link", { ...good, body: [...good.body, "see https://example.com"] }], ["markup", { ...good, body: [...good.body, "<script>"] }], ["phone", { ...good, body: [...good.body, "call 9876543210"] }],
  ];
  for (const [name, post] of bad) assert.notEqual(problem(post, []), "", name);
  assert.equal(problem({ ...good, title: guides[0].title }, guides), "duplicate");
});
