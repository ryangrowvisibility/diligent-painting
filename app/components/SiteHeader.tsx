"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#owner", label: "The Owner" },
  { href: "#process", label: "Process" },
  { href: "#reviews", label: "Reviews" },
  { href: "#estimate", label: "Estimate" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4">
      <nav
        className={`mt-4 flex w-full max-w-5xl items-center justify-between rounded-2xl px-3 py-2 pl-5 transition-all duration-500 ease-[cubic-bezier(0.22,0.7,0.16,1)] ${
          scrolled
            ? "border border-hairline bg-paper/90 backdrop-blur-xl shadow-[0_16px_40px_-26px_rgba(30,24,16,0.5)]"
            : "border border-transparent bg-paper/55 backdrop-blur-md"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-signal">
            <span className="font-display text-sm font-800 text-paper">D</span>
          </span>
          <span className="font-display text-[15px] font-700 tracking-tight text-ink">
            Diligent Painting
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-500 text-ink-soft transition-colors duration-300 hover:text-signal-deep"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="tel:+15594701269"
          className="group hidden items-center gap-2.5 rounded-xl bg-ink py-2.5 pl-4 pr-2.5 md:flex"
        >
          <span className="text-[12px] font-600 text-paper">(559) 470-1269</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-signal transition-transform duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="text-paper">
              <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-ink md:hidden"
        >
          <span
            className={`absolute h-[2px] w-4 bg-paper transition-all duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)] ${
              open ? "rotate-45" : "-translate-y-[3px]"
            }`}
          />
          <span
            className={`absolute h-[2px] w-4 bg-paper transition-all duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)] ${
              open ? "-rotate-45" : "translate-y-[3px]"
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 flex flex-col bg-paper/97 backdrop-blur-2xl transition-all duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)] md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-7 pt-28">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-3 border-b border-hairline py-5 font-display text-3xl font-700 text-ink transition-all duration-400"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(1.5rem)",
                transitionDelay: `${open ? 100 + i * 55 : 0}ms`,
              }}
            >
              <span className="font-sans text-xs font-600 text-signal">
                0{i + 1}
              </span>
              {l.label}
            </a>
          ))}
        </div>
        <div className="mt-auto px-7 pb-12">
          <a
            href="tel:+15594701269"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-2xl bg-signal px-6 py-5"
          >
            <span className="font-display text-sm font-700 text-paper">
              Call Faustino
            </span>
            <span className="font-display text-lg font-700 text-paper">
              (559) 470-1269
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
