"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "ember" | "cream" | "ghost";
  className?: string;
  external?: boolean;
};

export default function Magnetic({ href, children, variant = "ember", className = "", external }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const ixTo = gsap.quickTo(inner.current, "x", { duration: 0.6, ease: "power3.out" });
    const iyTo = gsap.quickTo(inner.current, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * 0.28); yTo(dy * 0.38); ixTo(dx * 0.12); iyTo(dy * 0.16);
    };
    const leave = () => { xTo(0); yTo(0); ixTo(0); iyTo(0); };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, []);

  const styles = {
    ember: "bg-ember-deep text-white hover:bg-[#ad341f] shadow-[0_18px_50px_-12px_rgba(229,83,58,.65)]",
    cream: "bg-cream text-ink hover:bg-white",
    ghost: "border border-cream/30 text-cream hover:border-cream hover:bg-cream/5",
  }[variant];

  return (
    <a
      ref={ref}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[0.95rem] font-semibold tracking-wide transition-colors duration-500 will-change-transform ${styles} ${className}`}
    >
      <span ref={inner} className="inline-flex items-center gap-3">
        {children}
        <svg className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </span>
    </a>
  );
}
