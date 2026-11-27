"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import Magnetic from "./Magnetic";
import { BOOK_URL } from "@/lib/content";
import { GOOGLE_COUNT, GOOGLE_RATING, GOOGLE_URL, STAR_SPLIT, googleReviews, testimonials } from "@/lib/reviews";

const filters = [
  { id: "all", label: "All" },
  { id: "women", label: "Women in business", match: /\b(women|female|ladies)\b/i },
  { id: "host", label: "The hosts", match: /\b(michelle|mitchelle|lynn|host|hosted|hosting)\b/i },
  { id: "first", label: "First timers", match: /\bfirst (time|event|networking)/i },
  { id: "venue", label: "The venues", match: /\b(venue|refinery|anthologist|drift|sanctum|mint leaf)\b/i },
] as const;

const PAGE = 30;

export default function ReviewsPage() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const more = useRef<HTMLDivElement>(null);

  const list = useMemo(() => {
    const f = filters.find((x) => x.id === filter);
    const q = query.trim().toLowerCase();
    return googleReviews.filter(
      (r) => (!f || !("match" in f) || f.match.test(r.text)) && (!q || r.text.toLowerCase().includes(q) || r.name.toLowerCase().includes(q))
    );
  }, [filter, query]);

  useEffect(() => setShown(PAGE), [filter, query]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".rp-line > span", { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.1, delay: 0.1 });
      gsap.from(".rp-fade", { opacity: 0, y: 24, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.4 });
    }, root);
    return () => ctx.revert();
  }, []);

  // reveal cards as they enter
  useEffect(() => {
    const items = root.current?.querySelectorAll(".rp-card:not(.in)");
    if (!items) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [list, shown]);

  // infinite load
  useEffect(() => {
    const el = more.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) setShown((v) => v + PAGE); }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [list]);

  const total = STAR_SPLIT.reduce((a, [, n]) => a + n, 0);

  return (
    <main ref={root}>
      <section className="mx-auto max-w-[1500px] px-5 pb-14 pt-40 md:px-10 md:pb-20 md:pt-52">
        <p className="eyebrow rp-fade mb-6">Reviews</p>
        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <h1 className="font-serif text-[clamp(3.2rem,9vw,9rem)] leading-[0.9] tracking-[-0.03em] md:col-span-7">
            <span className="rp-line line-mask"><span>What the room</span></span>
            <span className="rp-line line-mask"><span className="font-script text-ember tracking-normal">says.</span></span>
          </h1>
          <div className="rp-fade rounded-3xl border border-cream/10 bg-ink-2 p-7 md:col-span-5 md:p-9">
            <div className="flex items-end gap-5">
              <span className="font-display text-[5.5rem] leading-[0.8]">{GOOGLE_RATING}</span>
              <span className="pb-1 text-sm text-cream/65">
                <span className="block text-lg tracking-[0.2em] text-ember">★★★★★</span>
                from {GOOGLE_COUNT} Google reviews
              </span>
            </div>
            <ul className="mt-7 space-y-2">
              {STAR_SPLIT.map(([s, n]) => (
                <li key={s} className="flex items-center gap-3 text-xs text-cream/60">
                  <span className="w-6">{s}★</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream/10">
                    <span className="block h-full rounded-full bg-ember" style={{ width: `${(n / total) * 100}%` }} />
                  </span>
                  <span className="w-8 text-right">{n}</span>
                </li>
              ))}
            </ul>
            <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className="link-underline mt-6 inline-block text-sm text-cream/80">
              See every review on Google
            </a>
          </div>
        </div>
      </section>

      {/* featured testimonials */}
      <section className="mx-auto max-w-[1500px] px-5 pb-20 md:px-10 md:pb-28">
        <p className="eyebrow mb-8">From our members</p>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rp-card rv flex flex-col justify-between gap-8 rounded-3xl bg-cream p-8 text-ink">
              <blockquote className="font-serif text-xl leading-snug">&ldquo;{t.text}&rdquo;</blockquote>
              <figcaption className="text-sm">
                <span className="block font-semibold">{t.name}</span>
                <span className="text-ink/60">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* every google review */}
      <section className="mx-auto max-w-[1500px] px-5 pb-28 md:px-10">
        <div className="sticky top-[4.5rem] z-30 -mx-5 mb-10 flex flex-col gap-4 bg-ink/85 px-5 py-4 backdrop-blur-xl md:top-[5rem] md:-mx-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter reviews">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  filter === f.id ? "bg-cream text-ink" : "border border-cream/25 text-cream/75 hover:border-cream hover:text-cream"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">Search reviews</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reviews"
              className="w-full rounded-full border border-cream/20 bg-transparent px-5 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:border-cream focus:outline-none"
            />
          </label>
        </div>

        <p className="mb-6 text-sm text-cream/50">
          Showing {Math.min(shown, list.length)} of {list.length} written Google reviews
        </p>

        <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
          {list.slice(0, shown).map((r, i) => (
            <figure key={r.name + i} className="rp-card rv mb-5 break-inside-avoid rounded-3xl border border-cream/10 bg-ink-2 p-7">
              <p className="text-sm tracking-[0.2em] text-ember">{"★".repeat(r.stars)}</p>
              <blockquote className="mt-4 leading-relaxed text-cream/85">{r.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 font-semibold text-cream/80">
                  {r.name.trim().charAt(0).toUpperCase()}
                </span>
                <span>
                  <span className="block font-semibold">{r.name}</span>
                  <span className="text-cream/45">Google review</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        {list.length === 0 && <p className="py-20 text-center text-cream/60">No reviews match that search.</p>}
        {shown < list.length && <div ref={more} className="h-10" aria-hidden />}

        <div className="mt-20 flex flex-col items-center gap-6 text-center">
          <p className="font-serif text-[clamp(2rem,4.5vw,3.6rem)] leading-tight">
            See for <span className="font-script text-ember">yourself.</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Magnetic href={BOOK_URL} external>Book tickets</Magnetic>
            <Magnetic href={GOOGLE_URL} external variant="ghost">Reviews on Google</Magnetic>
          </div>
        </div>
      </section>
    </main>
  );
}
