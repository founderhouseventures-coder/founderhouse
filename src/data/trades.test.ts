import { test } from "node:test";
import assert from "node:assert/strict";
import { isCard, LETTERS, score, takes, trades } from "./trades.ts";

const cards = Array.from({ length: 256 }, (_, n) => [...LETTERS].filter((_, i) => n & (1 << i)).join("")).filter(isCard);

test("a card is four different lines in order", () => {
  assert.equal(cards.length, 70);
  for (const bad of ["", "abc", "abcde", "aabc", "dcba", "abcz"]) assert.ok(!isCard(bad), bad);
});

test("every trade has one card that brings all five calls", () => {
  assert.equal(new Set(trades.map((t) => t.slug)).size, 8);
  for (const t of trades) {
    assert.equal(t.people.length, 5, t.slug);
    assert.equal(Object.keys(t.lines).join(""), LETTERS, t.slug);
    assert.equal(cards.filter((c) => score(t, c) === 5).length, 1, t.slug);
  }
});

test("ready texts take the visitor's name and fit Google's 750 letters", () => {
  for (const t of trades) {
    const [google, away] = takes(t, "Asha", "Jaipur");
    assert.ok(google[2].includes("Asha") && google[2].includes("Jaipur") && google[2].length <= 750, t.slug);
    assert.ok(away[2].includes("Asha"), t.slug);
    assert.ok(takes(t, "", "")[0][2].startsWith("[your business name]"), t.slug);
  }
});
