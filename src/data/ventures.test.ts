import { test } from "node:test";
import assert from "node:assert/strict";
import { ventures, houses, stages, byStage, find } from "./ventures.ts";

test("every venture has a unique slug and a known house and stage", () => {
  assert.equal(new Set(ventures.map((v) => v.slug)).size, ventures.length);
  for (const v of ventures) {
    assert.ok(houses[v.house], v.slug);
    assert.ok(stages[v.stage], v.slug);
    if (v.url) assert.match(v.url, /^https:\/\//);
  }
});

test("lookups match the list", () => {
  const first = ventures[0];
  assert.equal(find(first.slug), first);
  assert.equal(find("no-such-venture"), undefined);
  assert.ok(byStage(first.stage).includes(first));
});
