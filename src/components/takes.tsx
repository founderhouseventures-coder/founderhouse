"use client";

import { useState } from "react";
import { useOwner } from "@/components/press";
import { takes, trade } from "@/data/trades";
import { useAwake } from "@/lib/keep";

export function Copy({ text, label = "Copy" }: { text: string; label?: string }) {
  const [said, setSaid] = useState("");
  const awake = useAwake();
  if (!awake) return null;
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setSaid("Copied"); } catch { setSaid("Select the text and copy it"); }
    setTimeout(() => setSaid(""), 2500);
  };
  return <button className="btn btn--ghost btn--sm" onClick={copy} type="button"><span aria-live="polite">{said || label}</span></button>;
}

/** Three texts the owner can use today, with or without our website. */
export default function Takes({ slug }: { slug: string }) {
  const { n, c } = useOwner();
  return (
    <div className="takes">
      {takes(trade(slug)!, n, c).map(([title, where, text]) => (
        <section className="take" key={title}>
          <div><h3>{title}</h3><p>{where}</p><Copy text={text} /></div>
          <pre>{text}</pre>
        </section>
      ))}
    </div>
  );
}
