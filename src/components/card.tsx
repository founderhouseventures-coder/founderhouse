import type { CSSProperties, ReactNode } from "react";
import type { Trade } from "@/data/trades";

const marks: Record<string, ReactNode> = {
  clinic: <path d="M18 8h12v10h10v12H30v10H18V30H8V18h10z" />,
  dental: <path d="M14 7c4 0 6 2 10 2s6-2 10-2c5 0 8 4 8 10 0 8-4 10-5 17-1 5-2 8-4 8-4 0-3-14-9-14s-5 14-9 14c-2 0-3-3-4-8C10 27 6 25 6 17 6 11 9 7 14 7z" />,
  coaching: <path d="M24 13c-5-4-11-5-19-5v28c8 0 14 1 19 5 5-4 11-5 19-5V8c-8 0-14 1-19 5zm0 0v28" />,
  salon: <path d="M13 41a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm22 0a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM16 30 33 6M32 30 15 6" />,
  restaurant: <path d="M24 38a14 14 0 1 0 0-28 14 14 0 0 0 0 28zm0-7a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM4 8v10m0 0v22M44 40V8c-3 2-4 8-4 14h4" />,
  gym: <path d="M16 24h16M10 13h6v22h-6zM32 13h6v22h-6zM4 18h6v12H4zM38 18h6v12h-6z" />,
  hotel: <path d="M8 34a16 16 0 0 1 32 0zM5 39h38M24 18v-5m-4 0h8" />,
  property: <path d="M6 23 24 8l18 15M11 20v21h26V20M20 41V28h8v13" />,
};

export const Mark = ({ slug }: { slug: string }) => (
  <svg aria-hidden className="card-mark" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2.4" viewBox="0 0 48 48">{marks[slug]}</svg>
);

export const paint = (t: Trade) => ({ "--stock": t.stock, "--ink": t.ink, "--desk": t.desk }) as CSSProperties;

/** The printed side. Room for four lines, as on any visiting card. */
export default function Card({ t, name, city, print = [], blanks = 0 }: { t: Trade; name?: string; city?: string; print?: string[]; blanks?: number }) {
  return (
    <span className="card" style={paint(t)}>
      <span className="card-top">
        <span className="card-name">{name || t.sample}</span>
        <Mark slug={t.slug} />
      </span>
      <span className="card-trade">{t.name}{city ? `, ${city}` : ""}</span>
      <span className="card-lines">
        {print.map((l) => <span key={l}>{l}</span>)}
        {Array.from({ length: blanks }, (_, i) => <span className="blank" key={i} />)}
      </span>
    </span>
  );
}
