"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { chapters, type Venture } from "@/data/ventures";

/** One product per screen. The page takes on each product's colour as it arrives. */
export default function Chapters({ items }: { items: Venture[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) root.style.setProperty("--h", (e.target as HTMLElement).dataset.hue!);
    }), { rootMargin: "-45% 0px -45% 0px" });
    root.querySelectorAll<HTMLElement>(".chapter").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  return (
    <div className="chapters" ref={ref} style={{ "--h": chapters[items[0].slug].hue } as React.CSSProperties}>
      {items.map((v, i) => {
        const c = chapters[v.slug];
        return (
          <section aria-labelledby={v.slug} className="chapter" data-hue={c.hue} key={v.slug} style={{ "--h": c.hue } as React.CSSProperties}>
            <div className="container chapter-grid">
              <div className="reveal">
                <span className="chapter-no">{String(i + 1).padStart(2, "0")} of {String(items.length).padStart(2, "0")}</span>
                <h2 id={v.slug}>{v.name}</h2>
                <p className="promise">{c.promise}</p>
                <dl className="why">
                  <div><dt>For</dt><dd>{c.who}</dd></div>
                  <div><dt>Ends</dt><dd>{c.pain}</dd></div>
                </dl>
                <div className="actions">
                  <a className="btn btn--tint" href={v.url} rel="noopener" target="_blank">Try {v.name}</a>
                  <Link className="btn btn--ghost" href={`/ventures/${v.slug}`}>The story</Link>
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
              <img alt={`${v.name} home screen`} className="shot reveal" loading="lazy" src={v.shot} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
