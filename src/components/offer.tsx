import Link from "next/link";
import { OFFER, PRICE } from "@/lib/site";

/** The one paid service, shown wherever a page ends. */
export default function Offer() {
  return (
    <section className="band">
      <div className="container close">
        <h2>A website for your business, from {PRICE}</h2>
        <p className="lead">Designed for your trade, with WhatsApp, call and enquiry buttons. One fixed price in writing before work starts, live 7 days after your content arrives, with the domain in your name.</p>
        <div className="actions">
          <Link className="btn btn--primary" href={OFFER}>See what is included</Link>
          <Link className="btn btn--ghost" href="/contact">Ask a question</Link>
        </div>
      </div>
    </section>
  );
}
