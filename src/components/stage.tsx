"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Venture } from "@/data/ventures";
import { stages } from "@/data/ventures";

/** The hero's stage: the house's real products, one after another. Only the slides next to the current one are mounted. */
export default function Stage({ items }: { items: Venture[] }) {
  const [on, setOn] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const n = items.length;
  useEffect(() => {
    if (!playing || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setOn((i) => (i + 1) % n), 4500);
    return () => clearInterval(t);
  }, [playing, held, n]);
  const go = (step: number) => { setPlaying(false); setOn((i) => (i + step + n) % n); };

  return (
    <section aria-label="Featured products" aria-roledescription="carousel" className="stage-wrap"
      onBlur={() => setHeld(false)} onFocus={() => setHeld(true)} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <div className="stage">
        {items.map((v, i) => [on, (on + 1) % n, (on - 1 + n) % n].includes(i) && (
          <figure className={i === on ? "on" : undefined} key={v.slug}>
            <Image alt={`${v.name}, the live product`} className="shot" height={900} preload={i === 0} sizes="(max-width: 60rem) 100vw, 58vw" src={v.shot!} width={1440} />
            <figcaption>
              <div>
                <b><Link href={`/ventures/${v.slug}`}>{v.name}</Link></b>
                <br /><span>{v.line}</span>
              </div>
              <span className="heat" data-stage={v.stage}><i />{stages[v.stage].name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="stage-keys">
        <button className="chip" onClick={() => go(-1)} type="button">Previous</button>
        <button className="chip stage-play" onClick={() => setPlaying(!playing)} type="button">{playing ? "Pause" : "Play"}</button>
        <button className="chip" onClick={() => go(1)} type="button">Next</button>
      </div>
    </section>
  );
}
