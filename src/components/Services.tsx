"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import Reveal from "./Reveal";

const SERVICE_KEYS = ["design", "engineering", "supervision"] as const;

/* ——— blueprint-style line art for each discipline ——— */

function ServiceArt({ i }: { i: number }) {
  const common = "transition-colors duration-500";
  if (i === 0) {
    /* Architectural Design — elevation study */
    return (
      <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
        <path d="M20 200 H300" stroke="#24252B" strokeWidth="1.5" />
        <rect x="60" y="110" width="120" height="90" stroke="#24252B" strokeWidth="1.5" />
        <rect x="180" y="70" width="80" height="130" stroke="#24252B" strokeWidth="1.5" />
        <path d="M50 110 H270" stroke="#24252B" strokeWidth="1.5" />
        <rect x="80" y="135" width="34" height="34" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1.5" />
        <rect x="126" y="135" width="34" height="34" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1.5" />
        <rect x="200" y="95" width="40" height="60" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1.5" />
        <path d="M60 170 H180" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1" strokeDasharray="5 6" />
        <circle cx="255" cy="45" r="16" className={`${common} text-brand`} stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 215 H140 M20 210 V220 M140 210 V220" stroke="#77777A" strokeWidth="1" />
        <path d="M30 30 L50 50 M50 30 L30 50" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  if (i === 1) {
    /* Engineering Consultancy — structural frame */
    return (
      <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
        <path d="M55 205 V55 M145 205 V55 M235 205 V55" stroke="#24252B" strokeWidth="1.5" />
        <path d="M35 90 H265 M35 145 H265 M35 205 H265" stroke="#24252B" strokeWidth="1.5" />
        <path d="M55 90 L145 55 M145 90 L235 55" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1.25" />
        <path d="M55 145 L145 90 M145 145 L235 90" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1.25" />
        <circle cx="55" cy="90" r="5" className={`${common} text-brand`} stroke="currentColor" strokeWidth="1.5" />
        <circle cx="145" cy="90" r="5" className={`${common} text-brand`} stroke="currentColor" strokeWidth="1.5" />
        <circle cx="235" cy="90" r="5" className={`${common} text-brand`} stroke="currentColor" strokeWidth="1.5" />
        <circle cx="145" cy="145" r="5" className={`${common} text-brand`} stroke="currentColor" strokeWidth="1.5" />
        <path d="M280 205 V70 M280 70 L262 92 M280 70 L298 92" stroke="#77777A" strokeWidth="1.25" />
        <path d="M20 55 H40 M20 55 L26 48 M20 55 L26 62" stroke="#77777A" strokeWidth="1" />
        <path d="M35 225 H265 M35 220 V230 M265 220 V230" stroke="#D92735" strokeWidth="1" />
      </svg>
    );
  }
  /* Design & Supervision — site + crane + approval */
  return (
    <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
      <path d="M20 205 H300" stroke="#24252B" strokeWidth="1.5" />
      <rect x="70" y="105" width="110" height="100" stroke="#24252B" strokeWidth="1.5" />
      <path d="M70 140 H180 M70 172 H180 M125 105 V205" stroke="#77777A" strokeWidth="1" />
      <path d="M70 105 L95 80 M180 105 L155 80" stroke="#24252B" strokeWidth="1.5" />
      <path d="M225 205 V55 H285" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1.5" />
      <path d="M255 55 V95" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1.5" />
      <rect x="243" y="95" width="24" height="16" className={`${common} text-brass group-hover:text-brand`} stroke="currentColor" strokeWidth="1.5" />
      <path d="M35 55 L50 70 L80 40" className={`${common} text-brand`} stroke="currentColor" strokeWidth="2" />
      <path d="M35 85 H150" stroke="#24252B" strokeWidth="1" strokeDasharray="5 6" />
      <path d="M20 222 H130 M20 217 V227 M130 217 V227" stroke="#D92735" strokeWidth="1" />
    </svg>
  );
}

export default function Services() {
  const { t } = useLang();

  return (
    <section id="services" className="relative bg-sand py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        {/* Header */}
        <div className="grid gap-6 border-b border-charcoal/15 pb-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-grey">
              <span className="h-px w-8 bg-brand" />
              {t.services.label}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-8">
            <h2 className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-bold leading-[1.06] text-charcoal">
              {t.services.title}
            </h2>
            <p className="mt-4 max-w-2xl text-charcoal/65">{t.services.intro}</p>
          </Reveal>
        </div>

        {/* Service rows */}
        <div>
          {t.services.items.map((item, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={item.n} delay={0.05}>
                <article className="group grid items-center gap-8 border-b border-charcoal/15 py-10 md:grid-cols-12 md:gap-14 md:py-14">
                  {/* Blueprint plate */}
                  <div
                    className={`relative md:col-span-5 ${
                      flip ? "md:order-2 md:col-start-8" : ""
                    }`}
                  >
                    <div className="blueprint-grid relative aspect-[4/3] overflow-hidden bg-white/70 p-6 ring-1 ring-charcoal/10 transition-shadow duration-500 group-hover:shadow-[0_24px_60px_-30px_rgba(36,37,43,0.45)] md:p-8">
                      <ServiceArt i={i} />
                      <span className="absolute bottom-4 start-5 font-display text-5xl font-bold text-charcoal/10 transition-colors duration-500 group-hover:text-brand/30">
                        {item.n}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`md:col-span-6 ${
                      flip ? "md:order-1 md:col-start-1" : "md:col-start-7"
                    }`}
                  >
                    <span className="text-[11px] uppercase tracking-[0.3em] text-brass">
                      {item.n}
                    </span>
                    <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-tight text-charcoal transition-colors duration-500 group-hover:text-brand">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-xl leading-[1.9] text-charcoal/70">
                      {item.desc}
                    </p>
                    <Link
                      href="#contact"
                      onClick={() => {
                        try {
                          window.sessionStorage.setItem(
                            "sab-service",
                            SERVICE_KEYS[i]
                          );
                        } catch {
                          /* ignore */
                        }
                      }}
                      className="mt-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal"
                    >
                      <span className="border-b border-brand pb-1 transition-colors group-hover:text-brand">
                        {t.services.cta}
                      </span>
                      <span
                        aria-hidden
                        className="inline-block transition-transform duration-500 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
