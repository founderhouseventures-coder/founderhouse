"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Page-wide motion: smooth scroll and one reveal per block. Nothing here hides content without JS. */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const lenis = matchMedia("(prefers-reduced-motion: reduce)").matches ? null : new Lenis({ autoRaf: true, lerp: 0.1 });
    lenis?.on("scroll", ScrollTrigger.update);
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => seen.observe(el));
    return () => { seen.disconnect(); lenis?.destroy(); };
  }, [path]);

  return null;
}
