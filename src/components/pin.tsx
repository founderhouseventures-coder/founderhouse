"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Holds the section while its .pin-track runs sideways; set up only after this section has hydrated. */
export default function Pin({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const pin = ref.current!;
    const track = pin.querySelector<HTMLElement>(".pin-track")!;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 60rem) and (prefers-reduced-motion: no-preference)", () => {
      const run = () => Math.max(0, track.scrollWidth - innerWidth);
      gsap.to(track, {
        x: () => -run(), ease: "none",
        scrollTrigger: { trigger: pin, pin: true, scrub: 0.6, end: () => `+=${run()}`, invalidateOnRefresh: true },
      });
    });
    return () => mm.revert();
  }, []);

  return <section aria-labelledby={label} className="pin band" ref={ref}>{children}</section>;
}
