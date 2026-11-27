"use client";

import { useEffect, useState } from "react";
import { BOOK_URL } from "@/lib/content";

export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-serif font-bold tracking-tight ${small ? "text-[1.15rem]" : "text-[1.35rem]"}`}>
        Socialite
        <br />
        Connections
      </span>
      <span className="mt-1.5 text-[0.5rem] font-semibold tracking-[0.3em] text-cream/55">NETWORK. INSPIRE. SOCIALISE</span>
    </span>
  );
}

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,padding] duration-700 ease-[var(--ease-luxe)] ${
        solid ? "bg-ink/70 py-3 backdrop-blur-xl" : "py-5 md:py-7"
      }`}
    >
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10">
        <a href="/">
          <Wordmark small />
        </a>
        <div className="hidden items-center gap-9 text-sm text-cream/80 md:flex">
          <a className="link-underline hover:text-cream" href="/#events">What&apos;s on</a>
          <a className="link-underline hover:text-cream" href="/#idea">The idea</a>
          <a className="link-underline hover:text-cream" href="/#rooms">Rooms</a>
          <a className="link-underline hover:text-cream" href="/gallery">Gallery</a>
          <a className="link-underline hover:text-cream" href="/reviews">Reviews</a>
        </div>
        <a
          href={BOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-ember-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-500 hover:bg-[#ad341f]"
        >
          Book tickets
        </a>
      </nav>
    </header>
  );
}
