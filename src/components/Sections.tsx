"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Magnetic from "./Magnetic";
import { Wordmark } from "./Nav";
import { BOOK_URL, EMAIL, FACEBOOK, INSTAGRAM, LINKTREE, events, gallery, reviews, rooms, ticker, venues } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* shared: CSS reveal driven by one IntersectionObserver per section (no layout reads, no ScrollTriggers) */
function useReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const targets = el.querySelectorAll(".rv, .rv-line");
    if (!("IntersectionObserver" in window)) { targets.forEach((t) => t.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [root]);
}

function Heading({ children, script, className = "" }: { children: React.ReactNode; script?: string; className?: string }) {
  return (
    <h2 className={`font-serif text-[clamp(2.4rem,6vw,5.6rem)] leading-[0.98] tracking-[-0.02em] ${className}`}>
      <span className="rv-line line-mask">
        <span>
          {children} {script && <span className="font-script text-ember text-[1.08em] tracking-normal">{script}</span>}
        </span>
      </span>
    </h2>
  );
}

/* ---------------- Ticker ---------------- */
export function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="relative z-10 overflow-hidden border-y border-cream/10 bg-ink py-5">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl uppercase tracking-wide text-cream/85 md:text-3xl">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className="h-2 w-2 rounded-full bg-ember" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Events ---------------- */
export function Events() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section id="events" ref={root} className="relative mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-40">
      <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
        <div>
          <p className="eyebrow rv mb-5">What&apos;s on</p>
          <Heading script="rooms">Upcoming</Heading>
        </div>
        <p className="rv max-w-sm text-cream/70">
          New events go live almost every day. Pick your industry, grab a ticket and we&apos;ll see you in the room.
        </p>
      </div>

      <ul className="border-t border-cream/12">
        {events.map((e, i) => (
          <li key={i} className="rv">
            <a
              href={e.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 overflow-hidden border-b border-cream/12 py-6 md:grid-cols-[7rem_1fr_18rem_auto] md:gap-8 md:py-8"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ember transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-y-100" />
              <span className="relative">
                {e.day ? (
                  <span className="flex flex-col leading-none">
                    <span className="font-display text-4xl md:text-5xl">{e.day}</span>
                    <span className="mt-1 text-[0.65rem] font-semibold tracking-[0.25em] text-cream/60 group-hover:text-white/80">
                      {e.month?.toUpperCase()} · {e.weekday?.toUpperCase()}
                    </span>
                  </span>
                ) : (
                  <span className="font-display text-4xl text-cream/25 transition-colors group-hover:text-white/60 md:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                )}
              </span>
              <span className="relative">
                <span className="block font-serif text-xl leading-tight md:text-3xl">{e.title}</span>
                <span className="mt-1.5 block text-sm text-cream/60 group-hover:text-white/85">
                  {e.room}
                  {e.venue ? ` · ${e.venue}` : ""}
                </span>
              </span>
              <span className="relative hidden text-sm text-cream/60 group-hover:text-white/85 md:block">
                {e.price ? <span className="font-display text-3xl text-cream group-hover:text-white">{e.price}</span> : "Dates & tickets on AllEvents"}
              </span>
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-white group-hover:bg-white group-hover:text-ember md:h-14 md:w-14">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="rv mt-12 flex justify-center">
        <Magnetic href={BOOK_URL} external variant="cream">See every event</Magnetic>
      </div>
    </section>
  );
}

/* ---------------- Idea (scrubbed word reveal) ---------------- */
const IDEA =
  "Socialite Connections is for everyone who enjoys business networking and a good night out. We bring together entrepreneurs, working professionals and investors who want to make new connections, and new friends.";

export function Idea() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".idea-w",
        { opacity: 0.22 },
        { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".idea-text", start: "top 75%", end: "bottom 45%", scrub: true } }
      );
      gsap.fromTo(".idea-img", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".idea-frame", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".idea-frame", { clipPath: "inset(12% 8% 12% 8% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none", scrollTrigger: { trigger: ".idea-frame", start: "top 90%", end: "top 30%", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="idea" ref={root} className="relative bg-cream text-ink">
      <div className="mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-40">
        <p className="eyebrow rv mb-8 !text-ink/55">The idea</p>
        <h2 className="font-serif text-[clamp(2.6rem,7vw,7rem)] leading-[0.95] tracking-[-0.025em]">
          <span className="rv-line line-mask"><span>We put the right people</span></span>
          <span className="rv-line line-mask">
            <span>
              in the same <span className="font-script text-ember tracking-normal">room.</span>
            </span>
          </span>
        </h2>

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-10">
          <p className="idea-text font-serif text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.25] md:col-span-7">
            {IDEA.split(" ").map((w, i) => (
              <span key={i} className="idea-w">{w} </span>
            ))}
          </p>
          <div className="flex flex-col justify-end gap-6 text-ink/70 md:col-span-4 md:col-start-9">
            <p className="rv">
              Every event is curated by industry and hosted at a venue with class. Mix, mingle and pitch, and leave with relationships that last long after the last drink.
            </p>
            <div className="rv grid grid-cols-2 gap-6 border-t border-ink/15 pt-6">
              <div>
                <p className="font-display text-5xl text-ink">Daily</p>
                <p className="mt-1 text-sm">Events almost every night of the week</p>
              </div>
              <div>
                <p className="font-display text-5xl text-ember">2023</p>
                <p className="mt-1 text-sm">Connecting London&apos;s professionals since</p>
              </div>
            </div>
          </div>
        </div>

        <div className="idea-frame relative mt-20 aspect-[4/5] overflow-hidden rounded-3xl md:mt-28 md:aspect-[16/8]">
          <div className="idea-img absolute inset-x-0 -top-[12%] h-[124%]">
            <Image src="/images/real-teal.webp" alt="Guests together at a Socialite Connections evening" fill sizes="(min-width: 1500px) 1420px, 100vw" quality={75} className="object-cover object-[50%_30%]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 text-xs font-semibold tracking-[0.25em] text-cream/85 md:bottom-10 md:left-10">
            A REAL SOCIALITE CONNECTIONS EVENING
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Rooms (cursor image reveal) ---------------- */
export function Rooms() {
  const root = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [hover, setHover] = useState(false);
  useReveal(root);
  useEffect(() => setHover(window.matchMedia("(hover: hover) and (min-width: 768px)").matches), []);

  useEffect(() => {
    const el = float.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
    const move = (e: MouseEvent) => { x(e.clientX); y(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section id="rooms" ref={root} className="relative mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-40">
      <div
        ref={float}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{ opacity: active === null ? 0 : 1, transition: "opacity .45s" }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          {hover && rooms.map((r, i) => (
            <div
              key={i}
              className="absolute left-0 top-0 h-[17rem] w-[13rem] overflow-hidden rounded-2xl shadow-2xl transition-[opacity,transform] duration-500"
              style={{ opacity: active === i ? 1 : 0, transform: `translate(-50%,-50%) rotate(${i % 2 ? 4 : -4}deg) scale(${active === i ? 1 : 0.9})` }}
            >
              <Image src={r.img} alt="" fill sizes="256px" quality={70} className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
        <div>
          <p className="eyebrow rv mb-5">Curated by industry</p>
          <Heading script="ambition">A room for every</Heading>
        </div>
        <p className="rv max-w-sm text-cream/70">Twenty plus industries, from BioTech to fashion to finance. Find your people.</p>
      </div>

      <ul className="grid border-t border-cream/12 md:grid-cols-2 md:gap-x-16" onMouseLeave={() => setActive(null)}>
        {rooms.map((r, i) => (
          <li key={r.name} className="rv">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setActive(i)}
              className="group flex items-baseline gap-5 border-b border-cream/12 py-5 md:py-7"
            >
              <span className="w-8 text-xs font-semibold tracking-widest text-ember">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-2xl transition-[transform,color] duration-700 ease-[var(--ease-luxe)] group-hover:translate-x-3 group-hover:text-ember md:text-4xl">
                {r.name}
              </span>
              <span className="ml-auto text-sm text-cream/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100">Find events</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Venues (horizontal pinned passage) ---------------- */
export function Venues() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useReveal(root);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const t = track.current!;
        gsap.to(t, {
          x: () => -(t.scrollWidth - window.innerWidth + 80),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + (t.scrollWidth - window.innerWidth), scrub: 1, pin: true, invalidateOnRefresh: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="venues" ref={root} className="relative overflow-hidden bg-ink-2 py-28 md:flex md:h-screen md:flex-col md:justify-center md:pb-0 md:pt-20">
      <div className="mx-auto mb-12 w-full max-w-[1500px] px-5 md:mb-16 md:px-10">
        <p className="eyebrow rv mb-5">Where we meet</p>
        <Heading script="finest">Hosted at London&apos;s</Heading>
      </div>
      <div ref={track} className="flex flex-col gap-4 px-5 md:w-max md:flex-row md:gap-6 md:px-10">
        {venues.map((v, i) => (
          <a
            key={v.name}
            href={`https://www.google.com/maps/search/${encodeURIComponent(v.name + " London")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-[22rem] flex-col justify-between overflow-hidden rounded-3xl border border-cream/12 p-7 md:h-[30rem] md:w-[26rem] md:p-9"
          >
            <Image src={v.img} alt={`Inside ${v.name}`} fill sizes="(min-width: 768px) 416px, 100vw" quality={70} style={{ objectPosition: (v as { pos?: string }).pos ?? "50% 50%" }} className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-[1.07]" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/20 transition-opacity duration-700 group-hover:opacity-80" />
            <span className="relative flex items-start justify-between">
              <span className="rounded-full border border-cream/30 bg-ink/40 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.28em] backdrop-blur-md">{v.area.toUpperCase()}</span>
              <span className="font-display text-4xl text-cream/70">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <span className="relative">
              <span className="block font-serif text-3xl leading-tight md:text-[2.6rem]">{v.name}</span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm text-cream/75 transition-colors group-hover:text-ember">
                View on map
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </span>
            </span>
          </a>
        ))}
        <div className="flex h-64 flex-col items-start justify-center gap-6 rounded-3xl bg-ember p-7 text-white md:h-[30rem] md:w-[24rem] md:p-10">
          <p className="font-serif text-3xl leading-tight md:text-4xl">The venue changes. The quality of the room doesn&apos;t.</p>
          <Magnetic href={BOOK_URL} external variant="cream">Find your next event</Magnetic>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
export function Reviews() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useReveal(root);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % reviews.length), 7000);
    return () => clearInterval(t);
  }, [i]);
  const r = reviews[i];
  return (
    <section ref={root} className="relative mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-40">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow rv mb-5">Google reviews</p>
          <Heading script="says">What the room</Heading>
        </div>
        <div className="rv flex items-center gap-4">
          <span className="font-display text-6xl">4.9</span>
          <span className="text-sm text-cream/60">
            <span className="block tracking-[0.2em] text-ember">★★★★★</span>
            343 Google reviews
          </span>
        </div>
      </div>

      <figure className="rv relative min-h-[22rem] rounded-[2rem] border border-cream/10 bg-ink-2 p-8 md:min-h-[24rem] md:p-16">
        <span className="pointer-events-none absolute right-8 top-2 font-serif text-[10rem] leading-none text-ember/25 md:right-14 md:text-[16rem]">&rdquo;</span>
        <blockquote key={i} className="relative max-w-4xl font-serif text-[clamp(1.5rem,3vw,2.75rem)] leading-[1.22]" style={{ animation: "fadeUp .9s var(--ease-luxe) both" }}>
          {r.quote}
        </blockquote>
        <figcaption className="relative mt-10 flex flex-wrap items-center justify-between gap-6">
          <span>
            <span className="block font-semibold">{r.name}</span>
            <span className="text-sm text-cream/55">Google review</span>
          </span>
          <span className="flex items-center gap-3">
            {reviews.map((_, k) => (
              <button
                key={k}
                aria-label={`Show review ${k + 1}`}
                onClick={() => setI(k)}
                className={`h-2.5 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-ember" : "w-2.5 bg-cream/25 hover:bg-cream/60"}`}
              />
            ))}
          </span>
        </figcaption>
      </figure>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}

/* ---------------- Gallery (parallax mosaic + lightbox) ---------------- */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useReveal(root);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".g-item").forEach((el, k) => {
        gsap.fromTo(el, { y: 60 + (k % 3) * 40 }, { y: -(30 + (k % 3) * 30), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((open + 1) % gallery.length);
      if (e.key === "ArrowLeft") setOpen((open - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const spans = ["md:col-span-7 aspect-[4/3]", "md:col-span-5 aspect-[4/5]", "md:col-span-5 aspect-[4/3]", "md:col-span-7 aspect-[16/10]", "md:col-span-6 aspect-[16/10]", "md:col-span-6 aspect-[16/10]"];

  return (
    <section id="gallery" ref={root} className="relative mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-40">
      <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
        <div>
          <p className="eyebrow rv mb-5">Gallery</p>
          <Heading script="room">In the</Heading>
        </div>
        <a href="/gallery" className="rv link-underline text-cream/75 hover:text-cream">
          View the full gallery
        </a>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
        {gallery.map((g, k) => (
          <button key={g.src + k} onClick={() => setOpen(k)} className={`g-item group relative overflow-hidden rounded-2xl ${spans[k]}`} aria-label={`Open photo: ${g.alt}`}>
            <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 58vw, 100vw" quality={70} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.06]" />
            <span className="absolute inset-0 bg-ink/20 transition-colors duration-700 group-hover:bg-transparent" />
            <span className="absolute bottom-4 right-4 flex h-11 w-11 scale-75 items-center justify-center rounded-full bg-cream text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
            </span>
          </button>
        ))}
      </div>
      <div className="rv mt-14 flex justify-center">
        <Magnetic href="/gallery" variant="cream">See the full gallery</Magnetic>
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <div className="relative h-[82vh] w-full max-w-6xl" style={{ animation: "fadeUp .6s var(--ease-luxe) both" }}>
            <Image src={gallery[open].src} alt={gallery[open].alt} fill sizes="100vw" quality={75} className="rounded-xl object-contain" />
          </div>
          <button className="absolute right-5 top-5 rounded-full border border-cream/30 px-4 py-2 text-sm" onClick={() => setOpen(null)}>Close</button>
          <button
            className="absolute left-4 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border border-cream/30 text-xl"
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + gallery.length) % gallery.length); }}
          >‹</button>
          <button
            className="absolute right-4 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border border-cream/30 text-xl"
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % gallery.length); }}
          >›</button>
          <p className="absolute bottom-6 text-sm text-cream/60">{String(open + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</p>
        </div>
      )}
    </section>
  );
}

/* ---------------- Finale ---------------- */
export function Finale() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".fin-img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="fin-img absolute inset-0">
        <Image src="/images/real-women.webp" alt="" fill sizes="100vw" quality={70} className="object-cover object-[50%_40%]" />
      </div>
      <div className="absolute inset-0 bg-ink/75" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_100%,rgba(229,83,58,.35),transparent)]" />
      <div className="relative mx-auto w-full max-w-[1500px] px-5 py-28 text-center md:px-10">
        <p className="eyebrow rv mb-6">Your seat is waiting</p>
        <h2 className="font-display uppercase leading-[0.9] text-[clamp(3.4rem,11vw,10.5rem)]">
          <span className="rv-line line-mask"><span>See who&apos;s in</span></span>
          <span className="rv-line line-mask"><span>the room <span className="font-script normal-case text-ember">tonight.</span></span></span>
        </h2>
        <p className="rv mx-auto mt-8 max-w-xl text-lg text-cream/80">
          New events go live almost daily across London. Find your industry, grab a ticket and come and meet the people worth knowing.
        </p>
        <div className="rv mt-10 flex flex-wrap justify-center gap-3">
          <Magnetic href={BOOK_URL} external className="!px-9 !py-5 !text-base">Book tickets</Magnetic>
          <Magnetic href={`mailto:${EMAIL}`} variant="ghost" className="!px-9 !py-5 !text-base">Get in touch</Magnetic>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink pb-28 pt-16 md:pb-12">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <Wordmark />
          <p className="mt-6 max-w-xs text-sm text-cream/60">Business networking and social events across London.</p>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><a className="link-underline" href="/#events">What&apos;s on</a></li>
            <li><a className="link-underline" href="/#rooms">Rooms</a></li>
            <li><a className="link-underline" href="/#venues">Venues</a></li>
            <li><a className="link-underline" href="/gallery">Gallery</a></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-4">Follow</p>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><a className="link-underline" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a className="link-underline" href={FACEBOOK} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a className="link-underline" href={LINKTREE} target="_blank" rel="noopener noreferrer">Linktree</a></li>
            <li><a className="link-underline" href={BOOK_URL} target="_blank" rel="noopener noreferrer">AllEvents</a></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-4">Get in touch</p>
          <a className="link-underline text-sm text-cream/80" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="mt-2 text-sm text-cream/60">London, UK</p>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-[1500px] flex-wrap justify-between gap-4 px-5 text-xs text-cream/40 md:px-10">
        <span>© Socialite Connections 2026. All rights reserved.</span>
        <span>Network. Inspire. Socialise.</span>
      </div>
    </footer>
  );
}

/* ---------------- Sticky mobile CTA ---------------- */
export function StickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed inset-x-4 bottom-4 z-50 transition-all duration-700 ease-[var(--ease-luxe)] md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}>
      <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-full bg-ember-deep py-3 pl-6 pr-3 font-semibold text-white shadow-[0_20px_50px_-10px_rgba(229,83,58,.7)]">
        Book tickets for an event
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ember">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </a>
    </div>
  );
}
