import { type NextRequest, NextResponse } from "next/server";
import { isCard, trade } from "@/data/trades";

/** The form's checkboxes become a short link that can be shared. */
export async function GET(request: NextRequest, { params }: RouteContext<"/four/[trade]/print">) {
  const slug = (await params).trade;
  const code = request.nextUrl.searchParams.getAll("l").sort().join("");
  const path = !trade(slug) ? "/four" : isCard(code) ? `/four/${slug}/${code}/mine` : `/four/${slug}`;
  return NextResponse.redirect(new URL(path, request.url), 303);
}
