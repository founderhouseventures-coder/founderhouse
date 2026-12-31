"use client";

import { type ReactNode, useState } from "react";
import Card, { paint } from "@/components/card";
import { trade, trades } from "@/data/trades";
import { keep, useAwake, useKept } from "@/lib/keep";

type Owner = { n: string; c: string; k: string };
/** What the visitor typed on their card, kept in this browser. */
export function useOwner(): Owner {
  const raw = useKept("card");
  try { return { n: "", c: "", k: "", ...JSON.parse(raw || "{}") }; } catch { return { n: "", c: "", k: "" }; }
}

/** Type a name and the card prints. Turn it over and it is a page. The form alone opens the full sample, so it works without scripts. */
export default function Press({ fixed, children }: { fixed?: string; children: ReactNode }) {
  const owner = useOwner();
  const awake = useAwake();
  const [over, setOver] = useState(false);
  const t = trade(fixed ?? owner.k) ?? trades[0];
  const set = (part: Partial<Owner>) => keep("card", JSON.stringify({ ...owner, ...part }));

  return (
    <div className="press">
      <div className="press-head">{children}</div>
      <div className="counter" style={paint(t)}>
        <div className="flip" data-over={over}>
          <div aria-hidden={over}><Card city={owner.c} name={owner.n} print={["Phone number", "WhatsApp number", "Timings", "Landmark"]} t={t} /></div>
          <div aria-hidden={!over} className="flip-back">
            <div className="mini" style={paint(t)}>
              <div className="mini-top"><b>{owner.n || t.sample}</b><span>{owner.c || "Your area"}</span></div>
              <p className="mini-head">{t.head}</p>
              <span className="mini-btn">{t.button}</span>
              <ul>{t.people.slice(0, 3).map((one) => <li key={one.who}>{one.page}</li>)}</ul>
            </div>
          </div>
        </div>
        {awake && <button aria-pressed={over} className="btn btn--card" onClick={() => setOver(!over)} type="button">{over ? "Back to the card" : "Turn the card over"}</button>}
      </div>
      <form action="/preview.html" className="press-form" data-va="website_sample">
        <div><label htmlFor="n">Business name</label>
          <input autoComplete="organization" id="n" maxLength={60} name="n" onChange={(e) => set({ n: e.target.value })} required value={owner.n} /></div>
        <div><label htmlFor="c">City or area</label>
          <input autoComplete="address-level2" id="c" maxLength={30} name="c" onChange={(e) => set({ c: e.target.value })} value={owner.c} /></div>
        {fixed
          ? <input name="k" type="hidden" value={fixed} />
          : <div><label htmlFor="k">Type of business</label>
            <select id="k" name="k" onChange={(e) => set({ k: e.target.value })} value={t.slug}>{trades.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}</select></div>}
        <button className="btn btn--primary" type="submit">Show my sample page</button>
      </form>
    </div>
  );
}
