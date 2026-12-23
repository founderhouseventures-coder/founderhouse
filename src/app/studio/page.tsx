import type { Metadata } from "next";
import Offer from "@/components/offer";
import { page } from "@/lib/site";

export const metadata: Metadata = page("/studio", "Studio: how Founder House builds software", "The rules behind our products: you press send, data stays local where it can, scores are guidance, and practice tools cannot touch real money.");

/** Rules the products already keep, each traced to one of them. */
const rules = [
  ["You press send", "Our tools prepare the reply or the booking message. A person checks it and sends it.", "ReviewFirn, SlotSkein"],
  ["Local when it can be", "Where the job can be done in your browser, your file is not uploaded.", "CampusFlow marks, StockMarrow, CrawlMica"],
  ["Guidance, never a verdict", "A score helps you decide. It is never a bank's decision or a doctor's.", "Unnati, VitalCue"],
  ["Practice stays practice", "The trading tool is wired to a test network and cannot place a real order.", "FuturesForge"],
];

export default function Studio() {
  return (
    <>
      <section className="container page-head">
        <h1>How the house builds</h1>
        <p className="lead">Small products, each doing one job, and client websites made with the same care.</p>
      </section>
      <section className="container block" style={{ paddingTop: 0 }}>
        <ul className="principles">
          {rules.map(([h, p, who]) => (
            <li className="reveal" key={h}><h2>{h}</h2><p>{p}</p><small>Kept by {who}</small></li>
          ))}
        </ul>
      </section>
      <Offer />
    </>
  );
}
