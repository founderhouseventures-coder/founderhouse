"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { OFFER } from "@/lib/site";

const links = [["/#cards", "Cards"], ["/four", "The game"], ["/ventures", "Products"], ["/guides", "Guides"], ["/contact", "Contact"]];

export default function Nav() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!menu.current?.contains(e.target as Node)) close(); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const list = links.map(([href, label]) => (
    <li key={href}><Link aria-current={path.startsWith(href) ? "page" : undefined} href={href} onClick={close}>{label}</Link></li>
  ));
  return (
    <header className="nav">
      <div className="container">
        <Link className="mark" href="/" onClick={close}><Image src="/brand/mark.svg" alt="" width={28} height={28} />Founder House</Link>
        <nav aria-label="Main" className="nav-wide"><ul>{list}</ul></nav>
        <Link className="btn btn--primary btn--sm" href={OFFER}>Get a website</Link>
        <details className="menu" onKeyDown={(e) => { if (e.key === "Escape") { close(); menu.current?.querySelector("summary")?.focus(); } }} ref={menu}>
          <summary>Menu</summary>
          <nav aria-label="Main"><ul>{list}</ul></nav>
        </details>
      </div>
    </header>
  );
}
