"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Do you offer free estimates?",
    a: "Yes. Faustino walks the space with you, talks through what you want, and gives you a clear written estimate at competitive pricing — no pressure and no surprises later. Clear communication is something customers single out about working with us.",
  },
  {
    q: "Are you licensed?",
    a: "Diligent Painting operates as a licensed painting contractor in Fresno. We are happy to confirm our license details directly when you call — we would rather you ask and know than wonder.",
  },
  {
    q: "What areas do you cover?",
    a: "We paint homes and commercial spaces across Fresno, Clovis and the wider Central Valley. If you are nearby and not sure, call (559) 470-1269 and we will let you know.",
  },
  {
    q: "Do you handle interior and exterior work?",
    a: "Both. We take on interior repainting, full exterior painting, residential and commercial projects, and drywall repair — including patching holes and finishing them so there are no visible patches once the paint goes on.",
  },
  {
    q: "Can you patch drywall before painting?",
    a: "That is one of the things we are known for. We patch drywall holes and damage, then repaint so the repair disappears completely into the wall. Attention to detail on that finish work is the standout in our reviews.",
  },
  {
    q: "How long does a typical job take?",
    a: "It depends on the size of the space and whether prep work like drywall repair is involved. When we give you the estimate we also give you a realistic timeline — and we keep you updated as the job moves, rather than leaving you guessing.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className={`rounded-2xl border transition-colors duration-300 ${
              isOpen
                ? "border-signal/40 bg-signal-tint/50"
                : "border-hairline bg-paper-2/60"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 px-6 py-5 text-left"
            >
              <span className="flex-1 font-display text-[16px] font-600 text-ink sm:text-lg">
                {f.q}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)] ${
                  isOpen ? "rotate-45 bg-signal" : "bg-ink"
                }`}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" className="text-paper">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div
              className="grid overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="max-w-[62ch] px-6 pb-6 text-[14px] leading-[1.75] text-ink-soft">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
