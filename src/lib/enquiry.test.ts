import { test } from "node:test";
import assert from "node:assert/strict";
import { enquiry } from "./enquiry.ts";
import { MAIL } from "./site.ts";

test("an enquiry keeps every character and goes only to the studio", () => {
  const message = "Line one & two?\nदुकान 100% #1";
  const url = new URL(enquiry({ name: "Asha", business: "Asha Dental, Pune", need: "A new website", message }).mail);
  assert.equal(url.pathname, MAIL);
  assert.equal(url.searchParams.get("subject"), "A new website: Asha Dental, Pune");
  assert.ok(url.searchParams.get("body")!.endsWith(message));
});

test("typed text cannot add recipients or headers", () => {
  const url = new URL(enquiry({ name: "x&bcc=a@b.co", business: "y\r\nBcc: a@b.co&cc=c@d.co", need: "Something else", message: "z&to=e@f.co" }).mail);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.doesNotMatch(url.searchParams.get("subject")!, /[\r\n]/);
});

test("a long Hindi message keeps the link short and the text whole", () => {
  const message = "दुकान ".repeat(200);
  const e = enquiry({ name: "आशा", business: "", need: "A new website", message });
  assert.ok(e.long && e.mail.length < 2000 && e.gmail.length < 2000);
  assert.ok(e.body.endsWith(message));
  const near = enquiry({ name: "आशा", business: "दुकान ".repeat(20), need: "A new website", message: "a".repeat(700) });
  assert.ok(near.mail.length < 2000 && near.gmail.length < 2000);
});
