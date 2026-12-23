"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Venture } from "@/data/ventures";
import { stages } from "@/data/ventures";

/** The hero's stage: the house's real products, one after another, each keyed to its stage. */
export default function Stage({ items }: { items: Venture[] }) {
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setOn((i) => (i + 1) % items.length), 3600);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <div className="stage" aria-roledescription="carousel" aria-label="Live products">
      {items.map((v, i) => (
        <figure className={i === on ? "on" : undefined} key={v.slug} aria-hidden={i !== on}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
          <img alt={`${v.name}, the live product`} className="shot" src={v.shot} loading={i ? "lazy" : undefined} />
          <figcaption>
            <div>
              <b><Link href={`/ventures/${v.slug}`} tabIndex={i === on ? 0 : -1}>{v.name}</Link></b>
              <br /><span>{v.line}</span>
            </div>
            <span className="heat" data-stage={v.stage}><i />{stages[v.stage].name}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
