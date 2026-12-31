import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Card, { paint } from "@/components/card";
import { Remember } from "@/components/four";
import { Copy } from "@/components/takes";
import { calls, isCard, score, trade, trades } from "@/data/trades";
import { page, SITE } from "@/lib/site";

type Props = PageProps<"/four/[trade]/[...code]">;
// One finished card per trade is built ahead. The other cards are made the first time someone opens them.
export const generateStaticParams = () => trades.flatMap((t) => [["abcd"], ["abcd", "mine"]].map((code) => ({ trade: t.slug, code })));

const read = async ({ params }: Props) => {
  const { trade: slug, code: [code, own, ...rest] } = await params;
  const t = trade(slug);
  return t && isCard(code) && !rest.length && (!own || own === "mine") ? { t, code, mine: own === "mine", got: score(t, code) } : undefined;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const r = await read(props);
  if (!r) return {};
  return { ...page(`/four/${r.t.slug}/${r.code}`, `This ${r.t.name.toLowerCase()} card brought ${r.got} of 5 calls`, "Four lines on a visiting card, five people with a question. Can your card do better?", "website", `/og-four-${r.got}.png`), robots: { index: false } };
}

export default async function Printed(props: Props) {
  const r = await read(props);
  if (!r) notFound();
  const { t, code, mine, got } = r;
  const link = `${SITE}/four/${t.slug}/${code}`;
  const next = trades[(trades.indexOf(t) + 1) % trades.length];
  const say = `I had room for four lines on a ${t.name.toLowerCase()} card. ${got} of 5 people called. ${got === 5 ? "Can you match it?" : "Can your card do better?"} ${link}`;
  return (
    <>
      <section className="trade-head" style={paint(t)}>
        <div className="container printed">
          <div>
            <h1>{mine ? got === 5 ? "All five called." : `${got} of 5 people called.` : got === 5 ? "Your friend's card made all five call." : `Your friend's card brought ${got} of 5 calls.`}</h1>
            {mine
              ? <><p className="lead">{got === 5 ? "Not a line wasted. Send it to someone who thinks a slogan belongs on a card." : "Same four lines, five different questions. Send it to a friend and see if they choose better."}</p>
                <div className="actions">
                  <a className="btn btn--primary" href={`https://wa.me/?text=${encodeURIComponent(say)}`} rel="noopener" target="_blank">Send on WhatsApp</a>
                  <Copy label="Copy the link" text={link} />
                  {got < 5 && <Link className="btn btn--ghost btn--sm" href={`/four/${t.slug}`}>Print it again</Link>}
                </div></>
              : <><p className="lead">{got === 5 ? "Match it if you can. The lines are the same eight, and only four fit." : "You get the same eight lines, and only four fit. Do better."}</p>
                <div className="actions"><Link className="btn btn--primary" href={`/four/${t.slug}`}>Print my card</Link></div></>}
          </div>
          <Card print={[...code].map((l) => t.lines[l])} t={t} />
        </div>
      </section>
      {mine && (
        <>
          <section className="container block">
            <h2>Who picked it up</h2>
            <ol className="people">
              {t.people.map((one) => {
                const hit = [...one.need].find((l) => code.includes(l));
                return (
                  <li data-called={calls(one, code)} key={one.who}>
                    <div><small>{one.who}</small><q lang="hi-Latn">{one.say}</q><p>{one.en}</p></div>
                    <p><b>{hit ? "Called." : "Put the card down."}</b> {hit ? `The card said: ${t.lines[hit]}.` : "The answer was not on the card."}</p>
                  </li>
                );
              })}
            </ol>
          </section>
          <section className="band">
            <div className="container block close">
              <h2>A page has room for all eight</h2>
              <p className="lead">And for the next question somebody asks. See yours with your name on it.</p>
              <div className="actions">
                <Link className="btn btn--primary" href={`/cards/${t.slug}`}>Turn this card into a page</Link>
                <Link className="btn btn--ghost" href={`/four/${next.slug}`}>Next card: {next.name}</Link>
              </div>
            </div>
          </section>
        </>
      )}
      <Remember got={got} mine={mine} slug={t.slug} />
    </>
  );
}
