"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Card, { Mark, paint } from "@/components/card";
import { useOwner } from "@/components/press";
import { LETTERS, ROOM, trade, trades } from "@/data/trades";
import { keep, kept, useAwake, useKept, useToday } from "@/lib/keep";

/** Pick the four lines. The form posts plain checkboxes, so it plays without scripts too. */
export function Pick({ slug }: { slug: string }) {
  const t = trade(slug)!;
  const [on, setOn] = useState<string[]>([]);
  const awake = useAwake();
  const friend = useKept(`friend:${slug}`);
  const { n, c } = useOwner();
  const left = ROOM - on.length;
  return (
    <form action={`/four/${slug}/print`} className="pick">
      <div className="counter" style={paint(t)}><Card blanks={left} city={c} name={n} print={[...on].sort().map((l) => t.lines[l])} t={t} /></div>
      <fieldset>
        <legend>Pick four lines to print</legend>
        {friend && <p className="friend">Your friend&apos;s card brought {friend} of 5 calls.</p>}
        {[...LETTERS].map((l) => (
          <label className="line" key={l}>
            <input checked={on.includes(l)} disabled={!left && !on.includes(l)} name="l" onChange={(e) => setOn(e.target.checked ? [...on, l] : on.filter((x) => x !== l))} type="checkbox" value={l} />
            {t.lines[l]}
          </label>
        ))}
        <div className="pick-end">
          <button className="btn btn--primary" disabled={awake && left > 0} type="submit">Print the card</button>
          <p aria-live="polite">{left ? `Room for ${left} more.` : "The card is full. Untick one to change it."}</p>
        </div>
      </fieldset>
    </form>
  );
}

/** Remembers a finished card, or a friend's score to beat. Shows nothing. */
export function Remember({ slug, got, mine }: { slug: string; got: number; mine: boolean }) {
  useEffect(() => {
    const key = `${mine ? "best" : "friend"}:${slug}`;
    if (!mine || got > Number(kept(key))) keep(key, String(got));
  }, [slug, got, mine]);
  return null;
}

function Round({ slug, today }: { slug: string; today: boolean }) {
  const t = trade(slug)!;
  const best = useKept(`best:${slug}`);
  return (
    <li>
      <Link className="round" data-today={today || undefined} href={`/four/${slug}`} style={paint(t)}>
        <Mark slug={slug} />
        <b>{t.name}</b>
        <span>{best ? `Your best: ${best} of 5 calls` : today ? "Today's card" : "Not printed yet"}</span>
      </Link>
    </li>
  );
}

export function Rounds() {
  const today = useToday(trades.length);
  return <ul className="rounds">{trades.map((t, i) => <Round key={t.slug} slug={t.slug} today={i === today} />)}</ul>;
}
