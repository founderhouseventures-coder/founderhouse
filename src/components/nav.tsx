"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["/ventures", "Ventures"], ["/studio", "Studio"], ["/contact", "Contact"]];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="nav">
      <div className="container">
        <Link className="mark" href="/">Founder House</Link>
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
