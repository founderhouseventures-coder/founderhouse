import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Studio" };

/** Rules the products already keep, each traced to one of them. */
const rules = [
  ["Nothing leaves without you", "Tools draft the mail and fill the form, then stop. You press send.", "AutoPilot Hustle, JobMail"],
  ["Your data stays on your device", "Where a product can work locally, it does, with no network code at all.", "Cramwise, DevBuddy, Patternly"],
  ["Guidance, never a verdict", "A score helps you decide. It is never a bank's decision or a doctor's.", "Unnati, VitalCue"],
  ["Safe by construction", "Practice tools are wired to test systems and cannot touch real money.", "FuturesForge, RateCart API"],
];

export default function Studio() {
  return (
    <>
      <section className="container page-head">
        <h1>How the house builds</h1>
        <p className="lead">Small products, each doing one job well, made for people who have no time for software that lies to them.</p>
      </section>
      <section className="container block" style={{ paddingTop: 0 }}>
        <ul className="principles">
          {rules.map(([h, p, who]) => (
            <li className="reveal" key={h}><h3>{h}</h3><p>{p}</p><small>Kept by {who}</small></li>
          ))}
        </ul>
      </section>
      <section className="band">
        <div className="container close">
          <h2 className="reveal">See the rules at work</h2>
          <Link className="btn btn--primary" href="/ventures">Browse the ventures</Link>
        </div>
      </section>
    </>
  );
}
