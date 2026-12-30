// Browser check against a running build: node scripts/smoke.mjs http://localhost:3000 [chrome|msedge]
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = process.argv[2] ?? "http://localhost:3000";
const site = "https://founderhouseventures.vercel.app";
const browser = await chromium.launch({ channel: process.argv[3] ?? "chrome" });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
// Vercel serves the analytics script, so it is missing on a local build.
await page.route("**/_vercel/**", (r) => r.fulfill({ contentType: "text/javascript", body: "" }));

const urls = [...(await (await fetch(`${base}/sitemap.xml`)).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const titles = new Set();
for (const url of urls) {
  const res = await fetch(url.replace(site, base));
  const html = await res.text();
  assert.equal(res.status, 200, url);
  assert.equal(html.match(/rel="canonical" href="(.*?)"/)?.[1], url, `canonical of ${url}`);
  titles.add(html.match(/<title>(.*?)<\/title>/)?.[1]);
}
assert.equal(titles.size, urls.length, "every page has its own title");
const products = new Set([...(await (await fetch(`${base}/ventures`)).text()).matchAll(/href="(\/ventures\/[a-z0-9-]+)"/g)].map((m) => m[1]));
assert.ok(products.size >= 49, "product links are in the HTML");
for (const path of products) assert.equal((await fetch(base + path)).status, 200, path);
assert.equal((await fetch(`${base}/no-such-page`)).status, 404);

await page.goto(base, { waitUntil: "networkidle" });
await page.locator(".window[aria-pressed=true]").focus();
await page.keyboard.press("ArrowDown");
const name = (await page.locator(".window:focus").getAttribute("aria-label")).split(",")[0];
await page.getByRole("link", { name: `See ${name}`, exact: true }).click();
await page.waitForURL("**/ventures/*");
assert.equal(await page.getByRole("heading", { level: 1 }).innerText(), name, "the open window leads to its own product");

await page.goto(`${base}/ventures?house=constructor`, { waitUntil: "networkidle" });
assert.equal(await page.locator(".ledger tbody tr").count(), products.size, "an unknown filter shows everything");
await page.getByRole("button", { name: /^Work & careers/ }).click();
await page.waitForURL("**house=work");
await page.waitForFunction((total) => document.querySelectorAll(".ledger tbody tr").length < total, products.size);

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base, { waitUntil: "networkidle" });
await page.locator(".menu summary").click();
await page.mouse.click(195, 700);
assert.equal(await page.locator(".menu[open]").count(), 0, "a tap outside closes the menu");
await page.locator(".menu summary").click();
await page.locator(".menu").getByRole("link", { name: "Contact" }).click();
await page.waitForURL("**/contact");
assert.equal(await page.locator(".menu[open]").count(), 0, "the menu closes after a tap");
assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scroll");
await page.getByLabel("Your name").fill(" ");
await page.getByLabel("Tell us about it").fill(" ");
await page.getByRole("button", { name: "Open in my email app" }).click();
await page.getByRole("status").getByText("Please add your name").waitFor();
await page.getByLabel("Your name").fill("Asha");
await page.getByLabel("Tell us about it").fill("A site for my clinic");
await page.getByRole("button", { name: "Open in my email app" }).click();
await page.getByRole("status").getByText("If your email app opened").waitFor();
assert.match(await page.getByLabel("Your message").inputValue(), /A site for my clinic$/);
assert.match(await page.getByRole("link", { name: "Open in Gmail" }).getAttribute("href"), /^https:\/\/mail\.google\.com\/.*clinic$/);
await page.getByLabel("Tell us about it").fill("Changed my mind");
assert.equal(await page.getByLabel("Your message").count(), 0, "editing the form drops the old message");

await page.goto(`${base}/websites`, { waitUntil: "networkidle" });
await page.getByLabel("Business name").fill("Asha Dental");
await page.getByLabel("City or area").fill("Jaipur");
await page.getByRole("button", { name: "Show my sample page" }).click();
await page.getByRole("heading", { name: "Your dentist in Jaipur, one message away." }).waitFor();

await page.goto(`${base}/preview.html?n=Asha%20Clinic%209876543210&c=Pune`);
assert.doesNotMatch(await page.locator("body").innerText(), /98765/, "a link cannot place a phone number on the concept page");
assert.deepEqual(errors, []);
await browser.close();
console.log(`ok: ${urls.length} pages`);
