"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { count, featured, stages, ventures, type Stage } from "@/data/ventures";

const COLS = 7;
const steps: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLS, ArrowUp: -COLS };

/** The hero's house: one window per product, lit by its real stage. Open a window and that product moves into the shopfront. */
export default function House() {
  const [on, setOn] = useState(ventures.indexOf(featured[0]));
  const v = ventures[on];
  // A finger that slides keeps its first window as the event target, so ask what is under it now.
  const slide = (e: PointerEvent) => {
    if (e.type === "pointermove" && !e.buttons) return;
    const i = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-window]")?.dataset.window;
    if (i) setOn(Number(i));
  };
  const walk = (e: KeyboardEvent<HTMLElement>) => {
    const next = on + steps[e.key];
    if (!ventures[next]) return;
    e.preventDefault();
    setOn(next);
    (e.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <section aria-label="The house and its products" className="house">
      <div aria-hidden className="roof"><i /></div>
      <div className="wall">
        <div aria-label={`${ventures.length} products, one window each. Use the arrow keys to move.`} className="windows" onKeyDown={walk} onPointerMove={slide} onPointerUp={slide} role="group">
          {ventures.map((w, i) => (
            <button aria-label={`${w.name}, ${stages[w.stage].name}`} aria-pressed={i === on} className="window" data-stage={w.stage} data-window={i} key={w.slug}
              onClick={() => setOn(i)} style={{ "--i": i, "--blind": ((i * 5) % 9) / 16 } as React.CSSProperties} tabIndex={i === on ? 0 : -1} type="button" />
          ))}
        </div>
        <div aria-live="polite" className="shopfront">
          <div className="shop-window" key={v.slug}>
            {v.shot
              ? <Image alt={`${v.name} home screen`} height={900} preload={v === featured[0]} sizes="(max-width: 40rem) 90vw, 28vw" src={v.shot} width={1440} />
              : <span>Not open yet</span>}
          </div>
          <div className="shop-sign">
            <b>{v.name}</b>
            <p>{v.line}</p>
            <Link href={`/ventures/${v.slug}`}>See {v.name}</Link>
          </div>
        </div>
      </div>
      <p className="house-key">
        <span>Open a window:</span>
        {(["live", "preview", "built"] as Stage[]).map((s) => <span className="heat" data-stage={s} key={s}><i />{count(s)} {stages[s].name.toLowerCase()}</span>)}
      </p>
    </section>
  );
}
