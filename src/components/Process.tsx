"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "@/lib/i18n";
import Reveal from "./Reveal";

/* ——— architectural line diagrams (one per step) ——— */

const diagrams: React.ReactNode[] = [
  // 01 Initial Vision — site, horizon, sun
  <svg key="d1" viewBox="0 0 260 160" fill="none" className="w-full">
    <path className="draw" d="M10 120 H250" stroke="#24252B" strokeWidth="1.5" />
    <path className="draw" d="M40 120 L90 70 L150 95 L210 55" stroke="#C8A45D" strokeWidth="1.5" />
    <circle className="draw" cx="200" cy="35" r="18" stroke="#D92735" strokeWidth="1.5" />
    <path className="draw" d="M10 135 H120" stroke="#24252B" strokeWidth="1" strokeDasharray="4 5" />
    <path className="draw" d="M10 145 H80" stroke="#77777A" strokeWidth="1" strokeDasharray="4 5" />
  </svg>,
  // 02 Concept — massing blocks
  <svg key="d2" viewBox="0 0 260 160" fill="none" className="w-full">
    <rect className="draw" x="30" y="70" width="90" height="70" stroke="#24252B" strokeWidth="1.5" />
    <rect className="draw" x="120" y="40" width="70" height="100" stroke="#24252B" strokeWidth="1.5" />
    <rect className="draw" x="190" y="85" width="45" height="55" stroke="#C8A45D" strokeWidth="1.5" />
    <path className="draw" d="M20 140 H245" stroke="#77777A" strokeWidth="1" />
    <path className="draw" d="M120 30 L190 30" stroke="#D92735" strokeWidth="1.5" />
  </svg>,
  // 03 Design — plan with rooms
  <svg key="d3" viewBox="0 0 260 160" fill="none" className="w-full">
    <rect className="draw" x="30" y="25" width="200" height="110" stroke="#24252B" strokeWidth="1.5" />
    <path className="draw" d="M110 25 V135" stroke="#24252B" strokeWidth="1.5" />
    <path className="draw" d="M110 85 H230" stroke="#24252B" strokeWidth="1.5" />
    <path className="draw" d="M170 85 V135" stroke="#24252B" strokeWidth="1.5" />
    <path className="draw" d="M30 60 H75" stroke="#C8A45D" strokeWidth="1.5" />
    <path className="draw" d="M55 60 V25" stroke="#C8A45D" strokeWidth="1.5" />
    <path className="draw" d="M30 150 H230" stroke="#D92735" strokeWidth="1" />
    <path className="draw" d="M30 145 V155 M230 145 V155" stroke="#D92735" strokeWidth="1" />
  </svg>,
  // 04 Engineering — structure grid
  <svg key="d4" viewBox="0 0 260 160" fill="none" className="w-full">
    <path className="draw" d="M45 140 V35 M115 140 V35 M185 140 V35" stroke="#24252B" strokeWidth="1.5" />
    <path className="draw" d="M30 60 H205 M30 95 H205 M30 140 H205" stroke="#24252B" strokeWidth="1.5" />
    <path className="draw" d="M45 60 L115 35 M115 60 L185 35" stroke="#C8A45D" strokeWidth="1.25" />
    <circle className="draw" cx="45" cy="60" r="4" stroke="#D92735" strokeWidth="1.5" />
    <circle className="draw" cx="115" cy="60" r="4" stroke="#D92735" strokeWidth="1.5" />
    <circle className="draw" cx="185" cy="60" r="4" stroke="#D92735" strokeWidth="1.5" />
    <path className="draw" d="M215 140 H245 M230 140 V55 M230 55 L215 70 M230 55 L245 70" stroke="#77777A" strokeWidth="1.25" />
  </svg>,
  // 05 Supervision — section under construction + check
  <svg key="d5" viewBox="0 0 260 160" fill="none" className="w-full">
    <path className="draw" d="M35 140 H225" stroke="#24252B" strokeWidth="1.5" />
    <rect className="draw" x="60" y="70" width="100" height="70" stroke="#24252B" strokeWidth="1.5" />
    <path className="draw" d="M60 95 H160 M110 70 V140" stroke="#77777A" strokeWidth="1" />
    <path className="draw" d="M175 140 V40 H215" stroke="#C8A45D" strokeWidth="1.5" />
    <path className="draw" d="M195 40 L195 60" stroke="#C8A45D" strokeWidth="1.5" />
    <path className="draw" d="M40 45 L52 57 L76 33" stroke="#D92735" strokeWidth="2" />
    <path className="draw" d="M60 35 H140" stroke="#24252B" strokeWidth="1" strokeDasharray="4 5" />
  </svg>,
];

export default function Process() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<SVGElement>(".draw").forEach((el) => {
        let len = 300;
        try {
          if (el instanceof SVGGeometryElement) len = el.getTotalLength();
        } catch {
          /* fallback length */
        }
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(el, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: (el.closest(".step") as HTMLElement) ?? el,
            start: "top 80%",
            end: "top 45%",
            scrub: 0.7,
          },
        });
      });

      gsap.fromTo(
        ".process-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-list",
            start: "top 72%",
            end: "bottom 78%",
            scrub: 0.5,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="relative bg-ivory py-24 md:py-36">
      <div ref={rootRef} className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          {/* Sticky intro */}
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal>
                <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-grey">
                  <span className="h-px w-8 bg-brand" />
                  {t.process.label}
                </p>
                <h2 className="mt-5 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.06] text-charcoal">
                  {t.process.title}
                </h2>
                <p className="mt-4 max-w-sm leading-relaxed text-charcoal/65">
                  {t.process.intro}
                </p>
                <div className="mt-8 border-t border-charcoal/15 pt-5">
                  <p className="max-w-sm text-xs leading-relaxed uppercase tracking-[0.1em] text-grey">
                    {t.process.note}
                  </p>
                </div>
                <div className="mt-8 hidden gap-2 md:flex" aria-hidden>
                  {["#24252B", "#C8A45D", "#D92735", "#F3EFE8"].map((c) => (
                    <span
                      key={c}
                      className="size-4 rounded-full ring-1 ring-charcoal/20"
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Steps */}
          <div className="process-list relative md:col-span-8">
            {/* animated spine */}
            <div className="absolute start-[18px] top-0 hidden h-full w-px bg-charcoal/10 md:block">
              <div className="process-line h-full w-full origin-top bg-gradient-to-b from-brass via-brass/70 to-brand" />
            </div>

            {t.process.steps.map((step, i) => (
              <Reveal key={step.n} delay={0.05}>
                <div className="step relative mb-10 border-b border-charcoal/15 pb-10 last:border-0 md:mb-14 md:ps-16">
                  {/* node */}
                  <span className="absolute start-0 top-1 hidden size-9 items-center justify-center rounded-full border border-charcoal/25 bg-ivory font-display text-[11px] font-semibold text-charcoal md:flex">
                    {step.n}
                  </span>

                  <div className="grid gap-6 sm:grid-cols-2 sm:items-start">
                    <div>
                      <span className="font-display text-xs tracking-[0.3em] text-brass md:hidden">
                        {step.n}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-charcoal md:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-[1.9] text-charcoal/70 md:text-[15px]">
                        {step.desc}
                      </p>
                    </div>
                    <div className="aspect-[26/16] bg-white/70 p-4 ring-1 ring-charcoal/10">
                      {diagrams[i]}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
