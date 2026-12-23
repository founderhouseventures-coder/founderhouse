import { test } from "node:test";
import assert from "node:assert/strict";
import { enquiryLink } from "./enquiry.ts";
import { MAIL } from "./site.ts";

test("an enquiry keeps every character and goes only to the studio", () => {
  const message = "Line one & two?\nदुकान 100% #1";
  const url = new URL(enquiryLink({ name: "Asha", business: "Asha Dental, Pune", need: "A new website", message }));
  assert.equal(url.pathname, MAIL);
  assert.equal(url.searchParams.get("subject"), "A new website: Asha Dental, Pune");
  assert.ok(url.searchParams.get("body")!.endsWith(message));
});

test("typed text cannot add recipients or headers", () => {
  const url = new URL(enquiryLink({ name: "x&bcc=a@b.co", business: "y\r\nBcc: a@b.co&cc=c@d.co", need: "Something else", message: "z&to=e@f.co" }));
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.doesNotMatch(url.searchParams.get("subject")!, /[\r\n]/);
});
