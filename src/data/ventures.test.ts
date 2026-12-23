import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chapters, count, deployed, find, houses, stages, ventures } from "./ventures.ts";

test("every venture is complete and unique", () => {
  assert.equal(new Set(ventures.map((v) => v.slug)).size, ventures.length);
  const urls = ventures.flatMap((v) => v.url ?? []);
  assert.equal(new Set(urls).size, urls.length, "two products share a link");
  for (const v of ventures) {
    assert.ok(Object.hasOwn(houses, v.house) && Object.hasOwn(stages, v.stage), v.slug);
    assert.ok(v.name && v.line && v.story && v.stack.length, v.slug);
    if (v.url) assert.match(v.url, /^https:\/\//, v.slug);
    assert.equal(Boolean(v.url), v.stage !== "built", `${v.slug}: stage and link disagree`);
    if (v.shot) assert.ok(existsSync(`public${v.shot}`), v.shot);
  }
});

test("links and featured entries belong to a venture", () => {
  for (const slug of [...Object.keys(deployed), ...Object.keys(chapters)]) assert.ok(find(slug), slug);
  for (const slug of Object.keys(chapters)) assert.ok(find(slug)!.url && find(slug)!.shot, slug);
});

test("names on vercel.app that belong to other people are never linked", () => {
  for (const v of ventures) assert.ok(!["https://pulsearena.vercel.app", "https://modelatlas.vercel.app"].includes(v.url ?? ""), v.slug);
});

test("the counts shown on the site add up", () => {
  assert.equal(count("live") + count("preview") + count("built"), ventures.length);
  assert.equal(find("no-such-venture"), undefined);
});
