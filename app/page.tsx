import SiteHeader from "./components/SiteHeader";
import FaqAccordion from "./components/FaqAccordion";
import Reveal from "./components/Reveal";

const PHONE = "(559) 470-1269";
const TEL = "+15594701269";
const AREAS = ["Fresno", "Clovis", "Central Valley"];

const SERVICES = [
  {
    n: "01",
    title: "Interior Painting",
    body: "Whole-house and room repainting done with proper prep, clean lines and careful coverage. The kind of interior finish that reads as deliberate, not rushed.",
    feature: true,
  },
  {
    n: "02",
    title: "Exterior Painting",
    body: "Exterior repainting that protects the house and refreshes the curb — surface prep first, then a finish built to hold up in the Central Valley sun.",
    feature: false,
  },
  {
    n: "03",
    title: "Drywall Repair",
    body: "Holes and damage patched, then finished and painted so the repair disappears entirely. No visible patches once we are done — that is the standard.",
    feature: false,
  },
  {
    n: "04",
    title: "Residential Projects",
    body: "Owner-led work for homeowners across Fresno and Clovis, with the clear communication that turns a paint job into a calm, predictable project.",
    feature: false,
  },
  {
    n: "05",
    title: "Commercial Painting",
    body: "Painting for commercial and business spaces — scoped honestly, scheduled around your operation, and finished to the same detail-first standard.",
    feature: false,
  },
];

const PROCESS = [
  {
    n: "01",
    title: "Walk-through & estimate",
    body: "Faustino visits the space, listens to what you want, and gives you a clear written estimate at competitive pricing. You know the scope and the cost before anything starts.",
  },
  {
    n: "02",
    title: "Prep & protect",
    body: "Furniture and floors are covered, surfaces are cleaned and sanded, and the room is set up properly. Good prep is the difference between a paint job and a finish.",
  },
  {
    n: "03",
    title: "Drywall repair",
    body: "If walls need patching, that happens before paint — holes filled, sanded smooth and feathered out so nothing telegraphs through the final coat.",
  },
  {
    n: "04",
    title: "Paint with care",
    body: "Clean lines, even coverage, attention to the edges and corners other crews skip. This is where the detail-first reputation is actually earned.",
  },
  {
    n: "05",
    title: "Final walk-through",
    body: "We walk the finished space with you, touch up anything you point out, and leave it clean. You sign off only when the work matches what we promised.",
  },
];

const REVIEWS = [
  {
    quote:
      "Hired Diligent for whole-house interior painting. The team was professional, communicated clearly the whole way through, and delivered very good quality at a fair price.",
    name: "Verified review",
    context: "Residential interior painting",
  },
  {
    quote:
      "Faustino's crew patched several drywall holes and repainted the room. The attention to detail was the standout — no visible patches at all once it was finished.",
    name: "Verified review",
    context: "Drywall repair & paint",
  },
  {
    quote:
      "Clear from the first conversation to the final walk-through. They told us what to expect, kept to it, and the finish work looked genuinely careful.",
    name: "Verified review",
    context: "Interior repaint",
  },
  {
    quote:
      "Competitive pricing without cutting corners. Diligent did exactly what the name says — the prep and the edges were handled properly. Easy to recommend.",
    name: "Verified review",
    context: "Exterior painting",
  },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    name: "Diligent Painting",
    description:
      "Fresno residential and commercial painting and drywall repair contractor owned by Faustino Zavala — detail-first work, clear communication and fair pricing.",
    telephone: PHONE,
    founder: "Faustino Zavala",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fresno",
      addressRegion: "CA",
      addressCountry: "US",
    },
    areaServed: "Fresno, Clovis and the Central Valley, CA",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "8",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main id="top" className="flex-1">
        {/* ── Hero — Editorial Split ───────────────────────── */}
        <section className="px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-signal-tint px-3.5 py-1.5 text-[11px] font-600 uppercase tracking-[0.14em] text-signal-deep">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                  Fresno · Clovis · Central Valley
                </span>
              </Reveal>
              <Reveal delay={70}>
                <h1 className="mt-6 font-display text-[clamp(2.8rem,7.5vw,5.7rem)] font-800 leading-[0.98] tracking-[-0.03em] text-ink">
                  Painting done
                  <br />
                  with{" "}
                  <span className="relative whitespace-nowrap text-signal">
                    diligence
                    <svg
                      className="absolute -bottom-2 left-0 w-full"
                      viewBox="0 0 300 12"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden
                    >
                      <path
                        d="M2 9C60 3 140 3 298 7"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  .
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-7 max-w-[50ch] text-[17px] leading-[1.7] text-ink-soft">
                  Diligent Painting is owner Faustino Zavala and his crew —
                  interior, exterior and drywall work for Fresno homes and
                  businesses. Clear communication, careful prep, and a finish
                  with no visible patches and no cut corners.
                </p>
              </Reveal>
              <Reveal delay={210}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={`tel:${TEL}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-signal py-2.5 pl-6 pr-2.5 sm:justify-start"
                  >
                    <span className="font-display text-[15px] font-700 text-paper">
                      Get a free estimate
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink transition-transform duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="text-paper">
                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                  <a
                    href="#work"
                    className="rounded-2xl border border-hairline px-6 py-3.5 text-center text-[14px] font-600 text-ink transition-colors duration-300 hover:bg-paper-2"
                  >
                    See what we paint
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Trust column */}
            <Reveal delay={170}>
              <div className="flex flex-col gap-3">
                <div className="rounded-[1.6rem] border border-hairline bg-ink p-7">
                  <div className="flex items-end justify-between">
                    <span className="font-display text-[3.4rem] font-800 leading-none text-paper">
                      5.0
                    </span>
                    <div className="flex gap-0.5 pb-2 text-signal" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <svg key={s} width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="m12 2 3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.6 3.2L6.7 14l-5-4.8 7-.9z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-[12px] font-500 text-paper/55">
                    Across customer reviews on Yelp & Nextdoor
                  </p>
                </div>
                <div className="rounded-[1.6rem] border border-hairline bg-paper-2/70 p-7">
                  <p className="text-[11px] font-600 uppercase tracking-[0.14em] text-signal-deep">
                    What we take on
                  </p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {[
                      "Interior & exterior painting",
                      "Residential & commercial",
                      "Drywall repair & finishing",
                    ].map((t) => (
                      <li key={t} className="flex items-center gap-2.5 text-[14px] font-500 text-ink">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-signal">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" className="text-paper">
                            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Star-rating strip ────────────────────────────── */}
        <section className="border-y border-hairline bg-paper-2/60">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-9 gap-y-3 px-5 py-5 sm:px-8">
            {[
              "5.0★ on Yelp & Nextdoor",
              "Owner-led — Faustino on every job",
              "Licensed painting contractor",
              "Free estimates · fair pricing",
            ].map((t) => (
              <span key={t} className="text-[12px] font-600 uppercase tracking-[0.1em] text-ink-soft">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* ── Work — Service detail, asymmetric ────────────── */}
        <section id="work" className="px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-[12px] font-600 uppercase tracking-[0.16em] text-signal-deep">
                    What we do
                  </span>
                  <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-800 leading-[1.03] tracking-[-0.02em] text-ink">
                    Five kinds of work, one standard of finish.
                  </h2>
                </div>
                <p className="max-w-[32ch] text-[14px] leading-[1.7] text-ink-soft">
                  Whatever the surface, the order is the same: prep it properly,
                  repair what is damaged, then paint it with care.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-3 lg:grid-cols-3">
              {/* Feature card spans two */}
              {SERVICES.filter((s) => s.feature).map((s) => (
                <Reveal key={s.n} className="lg:col-span-2">
                  <article className="group flex h-full flex-col justify-between gap-8 rounded-[1.8rem] bg-ink p-9 sm:flex-row sm:items-end">
                    <div>
                      <span className="font-sans text-[12px] font-600 text-signal">
                        {s.n} — Most requested
                      </span>
                      <h3 className="mt-4 font-display text-[2rem] font-800 leading-tight text-paper sm:text-[2.4rem]">
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.7] text-paper/65">
                        {s.body}
                      </p>
                    </div>
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-signal transition-transform duration-500 ease-[cubic-bezier(0.22,0.7,0.16,1)] group-hover:rotate-12">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-paper">
                        <path d="M3 21h6l11-11a2.8 2.8 0 0 0-4-4L5 17v4Z" strokeLinejoin="round" />
                        <path d="m14 6 4 4" strokeLinecap="round" />
                      </svg>
                    </span>
                  </article>
                </Reveal>
              ))}
              {/* First small card next to feature */}
              {SERVICES.filter((s) => !s.feature)
                .slice(0, 1)
                .map((s) => (
                  <Reveal key={s.n} delay={90}>
                    <article className="group flex h-full flex-col rounded-[1.8rem] border border-hairline bg-signal-tint/55 p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,0.7,0.16,1)] hover:-translate-y-1">
                      <span className="font-sans text-[12px] font-600 text-signal-deep">
                        {s.n}
                      </span>
                      <h3 className="mt-4 font-display text-xl font-700 leading-tight text-ink">
                        {s.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[14px] leading-[1.7] text-ink-soft">
                        {s.body}
                      </p>
                    </article>
                  </Reveal>
                ))}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {SERVICES.filter((s) => !s.feature)
                .slice(1)
                .map((s, i) => (
                  <Reveal key={s.n} delay={i * 90}>
                    <article className="group flex h-full flex-col rounded-[1.8rem] border border-hairline bg-paper-2/60 p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,0.7,0.16,1)] hover:-translate-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-[12px] font-600 text-signal-deep">
                          {s.n}
                        </span>
                        <span className="h-7 w-7 rounded-full border border-hairline transition-colors duration-400 group-hover:bg-signal" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-700 leading-tight text-ink">
                        {s.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[14px] leading-[1.7] text-ink-soft">
                        {s.body}
                      </p>
                    </article>
                  </Reveal>
                ))}
            </div>
          </div>
        </section>

        {/* ── The Owner — Long-form story ──────────────────── */}
        <section id="owner" className="bg-paper-2/60 px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <div>
                <span className="text-[12px] font-600 uppercase tracking-[0.16em] text-signal-deep">
                  The owner
                </span>
                <h2 className="mt-3 font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-800 leading-[1.02] tracking-[-0.02em] text-ink">
                  Faustino Zavala
                </h2>
                <div className="mt-7 flex flex-col gap-3">
                  <div className="rounded-2xl border border-hairline bg-paper p-5">
                    <span className="font-display text-3xl font-800 text-signal">
                      Hands-on
                    </span>
                    <p className="mt-1 text-[13px] font-500 text-ink-soft">
                      Faustino is on the job, not just on the invoice
                    </p>
                  </div>
                  <div className="rounded-2xl border border-hairline bg-paper p-5">
                    <span className="font-display text-3xl font-800 text-signal">
                      5.0★
                    </span>
                    <p className="mt-1 text-[13px] font-500 text-ink-soft">
                      Across reviews on Yelp and Nextdoor
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={110}>
              <div className="text-[16px] leading-[1.85] text-ink-soft">
                <p>
                  Diligent Painting is built around its owner. Faustino Zavala
                  runs the company with a hands-on approach — he is the person
                  who walks your space, talks through what you want, and stands
                  behind the finish at the end. The name was not chosen by
                  accident.
                </p>
                <p className="mt-5">
                  What customers describe, again and again, is the same set of
                  things: clear communication from the first conversation,
                  genuine attention to detail in the finish work, and pricing
                  that stays competitive without the job feeling cheap. One
                  customer summed up the drywall work simply — no visible patches
                  once it was done.
                </p>
                <p className="mt-5">
                  That is the whole idea here. Painting is easy to do quickly and
                  hard to do well. Diligent exists for the homeowners and
                  businesses across Fresno, Clovis and the Central Valley who
                  want the second kind — the prep handled properly, the edges cut
                  clean, the wall left looking like it was never damaged at all.
                </p>
                <p className="mt-7 rounded-2xl border-l-[3px] border-signal bg-paper p-6 font-display text-lg font-600 italic leading-relaxed text-ink">
                  &ldquo;Diligent did exactly what the name says — the prep and
                  the edges were handled properly, with no corners cut.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Process — Numbered list ──────────────────────── */}
        <section id="process" className="px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <span className="text-[12px] font-600 uppercase tracking-[0.16em] text-signal-deep">
                How a job runs
              </span>
              <h2 className="mt-3 max-w-[20ch] font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-800 leading-[1.03] tracking-[-0.02em] text-ink">
                Five steps, from first visit to final walk-through.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {PROCESS.map((p, i) => (
                <Reveal
                  key={p.n}
                  delay={(i % 3) * 80}
                  className={i === 4 ? "lg:col-span-1" : ""}
                >
                  <div className="flex h-full flex-col rounded-[1.6rem] border border-hairline bg-paper-2/55 p-7">
                    <span className="font-display text-[2.6rem] font-800 leading-none text-signal">
                      {p.n}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-700 leading-tight text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.7] text-ink-soft">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={160}>
                <a
                  href={`tel:${TEL}`}
                  className="group flex h-full flex-col justify-between rounded-[1.6rem] bg-signal p-7"
                >
                  <span className="font-display text-lg font-700 leading-tight text-paper">
                    Ready to start with step one?
                  </span>
                  <span className="mt-6 flex items-center justify-between">
                    <span className="font-display text-xl font-800 text-paper">
                      {PHONE}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink transition-transform duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="text-paper">
                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </span>
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Pull-quote band ──────────────────────────────── */}
        <section className="bg-ink px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <span className="text-[12px] font-600 uppercase tracking-[0.16em] text-signal">
                Drywall repair · in a customer&rsquo;s words
              </span>
              <blockquote className="mt-7 font-display text-[clamp(1.7rem,4vw,2.9rem)] font-700 leading-[1.2] tracking-[-0.015em] text-paper">
                &ldquo;The attention to detail was the standout — no visible
                patches at all once the room was finished.&rdquo;
              </blockquote>
              <p className="mt-7 text-[12px] font-600 uppercase tracking-[0.16em] text-paper/55">
                Verified review · Fresno
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Reviews — Named testimonial cards ────────────── */}
        <section id="reviews" className="px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <span className="text-[12px] font-600 uppercase tracking-[0.16em] text-signal-deep">
                Reviews · a perfect 5.0
              </span>
              <h2 className="mt-3 max-w-[22ch] font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-800 leading-[1.03] tracking-[-0.02em] text-ink">
                What Fresno homeowners say afterward.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-3 sm:grid-cols-2">
              {REVIEWS.map((r, i) => (
                <Reveal key={i} delay={(i % 2) * 90}>
                  <figure className="flex h-full flex-col rounded-[1.7rem] border border-hairline bg-paper-2/55 p-8">
                    <div className="flex gap-0.5 text-signal" aria-label="5 stars">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <svg key={s} width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="m12 2 3 6.5 7 .9-5 4.8 1.3 7L12 18l-6.6 3.2L6.7 14l-5-4.8 7-.9z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="mt-5 flex-1 font-display text-[17px] font-500 leading-[1.5] text-ink">
                      &ldquo;{r.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline pt-5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-signal font-display text-sm font-700 text-paper">
                        {r.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block text-[13px] font-600 text-ink">
                          {r.name}
                        </span>
                        <span className="block text-[11px] font-500 uppercase tracking-[0.1em] text-ink-soft">
                          {r.context}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section className="bg-paper-2/60 px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="text-[12px] font-600 uppercase tracking-[0.16em] text-signal-deep">
                  Good to know
                </span>
                <h2 className="mt-3 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-800 leading-[1.03] tracking-[-0.02em] text-ink">
                  Questions before you call.
                </h2>
                <p className="mt-5 max-w-[32ch] text-[14px] leading-[1.7] text-ink-soft">
                  Still unsure about something? Faustino is happy to answer it
                  directly — call {PHONE}.
                </p>
              </div>
            </Reveal>
            <Reveal delay={110}>
              <FaqAccordion />
            </Reveal>
          </div>
        </section>

        {/* ── Estimate — Phone-card contact ────────────────── */}
        <section id="estimate" className="px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="overflow-hidden rounded-[2rem] bg-ink">
              <div className="grid lg:grid-cols-[1.2fr_1fr]">
                <div className="p-9 sm:p-12">
                  <Reveal>
                    <span className="text-[12px] font-600 uppercase tracking-[0.16em] text-signal">
                      Free estimate
                    </span>
                    <h2 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,3.6rem)] font-800 leading-[1.02] tracking-[-0.02em] text-paper">
                      Tell Faustino what you want painted.
                    </h2>
                    <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.7] text-paper/65">
                      One call sets up a walk-through and a clear written
                      estimate. No pressure, no obligation — just an honest look
                      at the job and a fair price.
                    </p>
                    <a
                      href={`tel:${TEL}`}
                      className="group mt-8 inline-flex items-center gap-4 rounded-2xl bg-signal py-3 pl-7 pr-3"
                    >
                      <span className="font-display text-2xl font-800 text-paper sm:text-3xl">
                        {PHONE}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink transition-transform duration-400 ease-[cubic-bezier(0.22,0.7,0.16,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="text-paper">
                          <path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </a>
                  </Reveal>
                </div>

                <Reveal delay={120}>
                  <div className="grid h-full content-start gap-px bg-paper/10 lg:grid-cols-1">
                    <div className="bg-ink p-7 sm:p-9">
                      <span className="text-[11px] font-600 uppercase tracking-[0.16em] text-signal">
                        Areas served
                      </span>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {AREAS.map((a) => (
                          <span
                            key={a}
                            className="rounded-full border border-paper/15 px-3 py-1.5 text-[12px] font-600 text-paper"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-ink p-7 sm:p-9">
                      <span className="text-[11px] font-600 uppercase tracking-[0.16em] text-signal">
                        Hours
                      </span>
                      <p className="mt-2 text-[15px] leading-relaxed text-paper/80">
                        Monday – Friday · 8:00 AM – 5:00 PM
                      </p>
                    </div>
                    <div className="bg-ink p-7 sm:p-9">
                      <span className="text-[11px] font-600 uppercase tracking-[0.16em] text-signal">
                        Based in
                      </span>
                      <p className="mt-2 text-[15px] leading-relaxed text-paper/80">
                        Fresno, CA — residential & commercial work by
                        appointment
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="border-t border-hairline px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 border-b border-hairline pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-signal">
                  <span className="font-display text-sm font-800 text-paper">D</span>
                </span>
                <span className="font-display text-xl font-700 tracking-tight text-ink">
                  Diligent Painting
                </span>
              </div>
              <p className="mt-3 max-w-[42ch] text-[14px] leading-relaxed text-ink-soft">
                Owner-led interior, exterior and drywall painting for Fresno,
                Clovis and the Central Valley. Detail-first work, clear
                communication, fair pricing.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-2">
              {[
                { href: "#work", label: "Work" },
                { href: "#owner", label: "The Owner" },
                { href: "#process", label: "Process" },
                { href: "#reviews", label: "Reviews" },
                { href: "#estimate", label: "Estimate" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-[12px] font-600 uppercase tracking-[0.1em] text-ink-soft transition-colors duration-300 hover:text-signal-deep"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] font-500 text-ink-soft">
              © {new Date().getFullYear()} Diligent Painting · Owner Faustino Zavala · Fresno, CA
            </p>
            <a
              href={`tel:${TEL}`}
              className="text-[12px] font-600 uppercase tracking-[0.1em] text-signal-deep"
            >
              {PHONE}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
