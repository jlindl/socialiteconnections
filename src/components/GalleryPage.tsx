"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";
import { allPhotos } from "@/lib/photos";
import { BOOK_URL, INSTAGRAM } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const albums = ["All", "Networking", "Halloween party"] as const;
type Album = (typeof albums)[number];

export default function GalleryPage() {
  const root = useRef<HTMLElement>(null);
  const [album, setAlbum] = useState<Album>("All");
  const [open, setOpen] = useState<number | null>(null);
  const touch = useRef(0);

  const photos = useMemo(() => (album === "All" ? allPhotos : allPhotos.filter((p) => p.album === album)), [album]);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.from(".gp-line > span", { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.1, delay: 0.1 });
      gsap.from(".gp-fade", { opacity: 0, y: 24, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.4 });
    }, root);
    if (reduce) return () => ctx.revert();
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".gp-item");
      gsap.set(items, { opacity: 0, y: 70 });
      ScrollTrigger.batch(items, {
        start: "top 92%",
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.07, overwrite: true }),
      });
      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, [photos]);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((v) => (v! + 1) % photos.length);
      if (e.key === "ArrowLeft") setOpen((v) => (v! - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.documentElement.style.overflow = "";
    };
  }, [open, photos.length]);

  return (
    <main ref={root} className="relative">
      <section className="mx-auto max-w-[1500px] px-5 pb-12 pt-40 md:px-10 md:pb-20 md:pt-52">
        <p className="eyebrow gp-fade mb-6">Gallery · {allPhotos.length} photos</p>
        <h1 className="font-serif text-[clamp(3.2rem,10vw,10rem)] leading-[0.9] tracking-[-0.03em]">
          <span className="gp-line line-mask"><span>In the</span></span>
          <span className="gp-line line-mask"><span className="font-script text-ember tracking-normal">room.</span></span>
        </h1>
        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="gp-fade max-w-md text-cream/70">
            Real nights from Socialite Connections events across London. Networking evenings, parties and everything in between.
          </p>
          <div className="gp-fade flex flex-wrap gap-2" role="tablist" aria-label="Filter photos">
            {albums.map((a) => (
              <button
                key={a}
                role="tab"
                aria-selected={album === a}
                onClick={() => setAlbum(a)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-500 ${
                  album === a ? "bg-cream text-ink" : "border border-cream/25 text-cream/75 hover:border-cream hover:text-cream"
                }`}
              >
                {a}
                <span className="ml-2 opacity-50">{a === "All" ? allPhotos.length : allPhotos.filter((p) => p.album === a).length}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 pb-28 md:px-10">
        <div key={album} className="columns-1 gap-4 sm:columns-2 md:gap-6 lg:columns-3">
          {photos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setOpen(i)}
              className="gp-item group relative mb-4 block w-full overflow-hidden rounded-2xl md:mb-6"
              aria-label={`Open photo ${i + 1}: ${p.alt}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading={i < 6 ? "eager" : "lazy"}
                className="block h-auto w-full transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-ink/15 transition-colors duration-700 group-hover:bg-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-ink/55 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.22em] text-cream/90 opacity-0 backdrop-blur-md transition-opacity duration-500 group-hover:opacity-100">
                {p.album.toUpperCase()}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center gap-6 text-center">
          <p className="font-serif text-[clamp(2rem,4.5vw,3.6rem)] leading-tight">
            Your photo could be <span className="font-script text-ember">next.</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Magnetic href={BOOK_URL} external>Book tickets</Magnetic>
            <Magnetic href={INSTAGRAM} external variant="ghost">Follow on Instagram</Magnetic>
          </div>
        </div>
      </section>

      {open !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) setOpen((v) => (dx < 0 ? (v! + 1) % photos.length : (v! - 1 + photos.length) % photos.length));
          }}
        >
          <img
            key={photos[open].src}
            src={photos[open].src}
            alt={photos[open].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[84vh] max-w-full rounded-xl object-contain"
            style={{ animation: "gpIn .6s var(--ease-luxe) both" }}
          />
          <button className="absolute right-5 top-5 rounded-full border border-cream/30 px-4 py-2 text-sm hover:bg-cream hover:text-ink" onClick={() => setOpen(null)}>Close</button>
          <button
            className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 rounded-full border border-cream/30 text-xl hover:bg-cream hover:text-ink md:block"
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + photos.length) % photos.length); }}
          >‹</button>
          <button
            className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 rounded-full border border-cream/30 text-xl hover:bg-cream hover:text-ink md:block"
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % photos.length); }}
          >›</button>
          <p className="absolute bottom-6 text-sm text-cream/60">
            {String(open + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")} · {photos[open].album}
          </p>
          <style>{`@keyframes gpIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}`}</style>
        </div>
      )}
    </main>
  );
}
