import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/enquiry-form";
import { MAIL, OFFER, page, PRICE } from "@/lib/site";

export const metadata: Metadata = page("/contact", "Contact: ask for a website quote or product help", `Tell Founder House what you need. Website quotes from ${PRICE}, given in writing, and help with any of our products.`);

export default function Contact() {
  return (
    <section className="container page-head contact">
      <div>
        <h1>Tell us what you need</h1>
        <p className="lead">Write in English, Hindi or Hinglish. For a website, you get a fixed quote in writing within 1 day, before any work starts.</p>
      </div>
      <EnquiryForm />
        <dl className="answers">
          <div><dt>Email</dt><dd><a href={`mailto:${MAIL}`}>{MAIL}</a></dd></div>
          <div><dt>Website quotes</dt><dd>Say what the business does, your city, and what customers should do on the site. <Link href={OFFER}>See price and scope</Link>.</dd></div>
          <div><dt>Product help</dt><dd>Name the product and what you saw. A screenshot helps. Please leave out passwords and customer data.</dd></div>
          <div><dt>Security report</dt><dd>Email us with &quot;Security&quot; in the subject. Please do not post it publicly first.</dd></div>
        </dl>
    </section>
  );
}
