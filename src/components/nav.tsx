"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["/ventures", "Ventures"], ["/studio", "Studio"], ["/contact", "Contact"]];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="nav">
      <div className="container">
        <Link className="mark" href="/"><Image src="/brand/mark.svg" alt="" width={28} height={28} />Founder House</Link>
        <ul>
          {links.map(([href, label]) => (
            <li key={href}><Link aria-current={path.startsWith(href) ? "page" : undefined} href={href}>{label}</Link></li>
          ))}
        </ul>
        <Link className="btn btn--primary btn--sm" href="/ventures">See the ventures</Link>
      </div>
    </header>
  );
}
