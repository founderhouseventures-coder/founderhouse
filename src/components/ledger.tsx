"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { houses, stages, ventures, type House } from "@/data/ventures";

/** The full list, filtered by house; the filter lives in the URL so a house can be linked to. */
export default function Ledger() {
  const params = useSearchParams();
  const router = useRouter();
  const pick = params.get("house") as House | null;
  const shown = pick && houses[pick] ? ventures.filter((v) => v.house === pick) : ventures;
  const set = (h?: House) => router.replace(h ? `/ventures?house=${h}` : "/ventures", { scroll: false });

  return (
    <>
      <div className="chips" role="group" aria-label="Filter by house">
        <button aria-pressed={!pick} className="chip" onClick={() => set()} type="button">All {ventures.length}</button>
        {(Object.keys(houses) as House[]).map((h) => (
          <button aria-pressed={pick === h} className="chip" key={h} onClick={() => set(h)} type="button">
            {houses[h].name} {ventures.filter((v) => v.house === h).length}
          </button>
        ))}
      </div>
      <table className="ledger">
        <thead><tr><th>Product</th><th className="wide">What it does</th><th className="wide">Built with</th><th>Stage</th></tr></thead>
        <tbody>
          {shown.map((v) => (
            <tr key={v.slug}>
              <td><Link href={`/ventures/${v.slug}`}>{v.name}</Link></td>
              <td className="muted wide">{v.line}</td>
              <td className="muted wide">{v.stack.join(", ")}</td>
              <td><span className="heat" data-stage={v.stage}><i />{stages[v.stage].name}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
