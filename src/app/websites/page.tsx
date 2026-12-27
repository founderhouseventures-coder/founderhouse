import type { Metadata } from "next";
import Link from "next/link";
import { crumbs, ld, MAIL, OFFER, page, PRICE } from "@/lib/site";

export const metadata: Metadata = page(OFFER, `Business website from ${PRICE}`, `A website for your clinic, coaching centre, salon or shop from ${PRICE}. Fixed price in writing, live 7 days after your content arrives, domain in your name.`);

const trades = [["dental", "Dental clinic"], ["clinic", "Clinic"], ["coaching", "Coaching centre"], ["salon", "Salon"], ["restaurant", "Restaurant"], ["gym", "Gym"], ["hotel", "Hotel"], ["property", "Property"]];

const included = [
  ["Design for your trade", "Colours, words and layout chosen for your business and your customers. It opens well on a phone first."],
  ["Ways to reach you", "WhatsApp, call and enquiry buttons, with your timings and a Google map."],
  ["Ready for Google", "Page titles, a sitemap and business details that search engines can read. Nobody can promise you a rank."],
  ["Yours to keep", "The domain is in your name. You get the code and the logins at handover."],
];

const steps = [
  ["You write to us", "Tell us what the business does and your city."],
  ["Quote within 1 day", "One fixed price in writing, with the scope, payment stages and what happens if either side cancels."],
  ["You send the content", "Timings, services, prices you want to show, and 3 to 5 photos. No customer or patient photos."],
  ["Live in 7 days", "Counted from the day your content arrives. You check it before it opens to everyone."],
];

const faq = [
  ["What does it cost?", `From ${PRICE}. The final price depends on the pages you need, and you see it in writing before any work starts.`],
  ["Are the domain and hosting included?", "The written quote lists both, with any yearly cost, so nothing is a surprise later."],
  ["I already have a Facebook or Instagram page. Do I need this?", "Keep it. A website holds the things people look for first, your timings, prices and the way to reach you, in one place that belongs to you."],
  ["My website has stopped opening. Can you fix it?", "Often it is an expired domain, and you can renew that yourself with the company you bought it from. If that is all it is, we will say so."],
  ["Can you add booking or online payment?", "Yes, as extra work in the same written quote."],
];

const service = ld({ "@type": "Service", name: "Business website design", provider: { "@type": "Organization", name: "Founder House Ventures", email: MAIL }, areaServed: "IN", offers: { "@type": "Offer", price: PRICE.replace(/\D/g, ""), priceCurrency: "INR" } });

export default function Websites() {
  return (
    <>
      <section className="container page-head contact">
        <div>
          <h1>A website for your business, from {PRICE}</h1>
          <p className="lead">See a sample home page with your name on it before you spend anything.</p>
        </div>
        <form action="/preview.html" className="form" data-va="website_sample">
          <label htmlFor="n">Business name</label>
          <input autoComplete="organization" id="n" maxLength={60} name="n" required />
          <label htmlFor="c">City or area</label>
          <input autoComplete="address-level2" id="c" maxLength={30} name="c" />
          <label htmlFor="k">Type of business</label>
          <select id="k" name="k">{trades.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          <button className="btn btn--primary" type="submit">Show my sample page</button>
        </form>
      </section>

      <section className="container block">
        <h2>What you get</h2>
        <ul className="principles" style={{ marginTop: "var(--space-2xl)" }}>
          {included.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}
        </ul>
      </section>

      <section className="band">
        <div className="container close">
          <h2>How it goes</h2>
          <ol className="facts" style={{ marginBlock: 0 }}>
            {steps.map(([h, p]) => <li key={h}><b>{h}</b><span>{p}</span></li>)}
          </ol>
          <p lang="hi-Latn">Hindi ya Hinglish mein likh sakte hain. Pehle likhit daam milega, phir kaam shuru hoga.</p>
          <div className="actions">
            <Link className="btn btn--primary" href="/contact">Ask for a written quote</Link>
          </div>
        </div>
      </section>

      <section className="container block">
        <h2>Questions people ask</h2>
        <dl className="answers" style={{ marginTop: "var(--space-xl)" }}>
          {faq.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
        </dl>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: service }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: crumbs(["Home", "/"], ["Websites", OFFER]) }} />
    </>
  );
}
