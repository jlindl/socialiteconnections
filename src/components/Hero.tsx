"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";
import { BOOK_URL } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // intro
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .from(".h-door", { clipPath: "inset(48% 47% 48% 47% round 999px)", duration: 1.8, ease: "expo.inOut" })
        .from(".h-line > span", { yPercent: 110, duration: 1.4, stagger: 0.1 }, "-=1.0")
        .from(".h-fade", { opacity: 0, y: 24, duration: 1.2, stagger: 0.08 }, "-=1.0");

      if (reduce) return;
      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 768px)", mob: "(max-width: 767px)" }, (c) => {
        const { desk } = c.conditions as { desk: boolean };
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", scrub: 1, pin: true, anticipatePin: 1 },
        });
        tl.fromTo(
          ".h-door",
          { clipPath: desk ? "inset(10% 34% 10% 34% round 999px)" : "inset(18% 14% 26% 14% round 999px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" },
          0
        )
          .fromTo(".h-door img", { scale: 1.25 }, { scale: 1, ease: "none" }, 0)
          .to(".h-copy", { yPercent: -18, opacity: 0, ease: "power1.in", duration: 0.4 }, 0)
          .fromTo(".h-shade", { opacity: 0 }, { opacity: 1, ease: "none" }, 0.2)
          .fromTo(".h-after > *", { opacity: 0, y: 60 }, { opacity: 1, y: 0, stagger: 0.08, ease: "power2.out" }, 0.45);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      {/* the doorway: a glimpse of the room that opens as you scroll */}
      <div className="h-door absolute inset-0 [clip-path:inset(18%_14%_26%_14%_round_999px)] md:[clip-path:inset(10%_34%_10%_34%_round_999px)]">
        <img src="/images/hero.webp" alt="Guests networking at a Socialite Connections evening in London" className="h-full w-full object-cover object-[62%_center]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/10 to-ink/60" />
      </div>
      <div className="h-shade pointer-events-none absolute inset-0 bg-ink/55 opacity-0" />

      <div className="h-copy relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-end px-5 pb-28 pt-32 md:px-10 md:pb-14">
        <p className="h-fade eyebrow mb-5 md:mb-7">
          London · Business networking &amp; social events
        </p>
        <h1 className="font-display uppercase leading-[0.9] tracking-[0.005em] text-[clamp(3.2rem,8.6vw,9.6rem)]">
          <span className="h-line line-mask"><span>Where introductions</span></span>
          <span className="h-line line-mask">
            <span>
              become <span className="text-ember">opportunities.</span>
            </span>
          </span>
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="h-fade max-w-[30rem] text-[1.02rem] leading-relaxed text-cream/80 md:text-lg">
            Socialite Connections brings London&apos;s entrepreneurs, founders, professionals and investors together, almost every evening, at the city&apos;s most refined venues.
          </p>
          <div className="h-fade flex flex-wrap gap-3">
            <Magnetic href={BOOK_URL} external>Book tickets</Magnetic>
            <Magnetic href="#events" variant="ghost">What&apos;s on</Magnetic>
          </div>
        </div>
      </div>

      <div className="h-after pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow opacity-0">Since 2023</p>
        <p className="mt-4 font-serif text-[clamp(2.6rem,7vw,7rem)] leading-[0.95] opacity-0">
          Network. Inspire.
          <br />
          <span className="font-script text-ember text-[1.15em]">Socialise.</span>
        </p>
      </div>
    </section>
  );
}
