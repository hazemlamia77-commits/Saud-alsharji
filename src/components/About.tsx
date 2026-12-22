"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function About() {
  const { t } = useLang();
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" className="relative bg-ivory py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        {/* Header */}
        <div className="grid gap-6 border-b border-charcoal/15 pb-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-grey">
              <span className="h-px w-8 bg-brand" />
              {t.about.label}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-8">
            <h2 className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-bold leading-[1.06] text-charcoal">
              {t.about.title}
            </h2>
          </Reveal>
        </div>

        {/* Body */}
        <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-16">
          {/* Image */}
          <Reveal className="md:col-span-5">
            <div ref={imgRef} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <motion.div style={{ y: imgY }} className="absolute -inset-y-[10%] inset-x-0">
                  <Image
                    src="/images/about-studio.jpg"
                    alt={t.about.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 to-transparent" />
              </div>
              {/* red accent tab */}
              <div className="absolute -end-4 top-8 hidden h-24 w-1 bg-brand md:block" />
              <p className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-grey">
                <span>{t.about.caption}</span>
                <span className="text-brass">◆</span>
              </p>
            </div>
          </Reveal>

          {/* Text */}
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-display text-xl font-medium leading-relaxed text-charcoal md:text-2xl">
                {t.about.lead}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 border-s-2 border-brand bg-white/60 px-6 py-5">
                <p className="text-sm font-medium uppercase tracking-[0.14em] text-charcoal md:text-[15px]">
                  {t.about.verified}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-8 leading-[1.9] text-charcoal/75">
                {t.about.body1}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 leading-[1.9] text-charcoal/75">
                {t.about.body2}
              </p>
            </Reveal>

            {/* Quote */}
            <Reveal delay={0.22}>
              <figure className="mt-12 border-t border-charcoal/15 pt-8">
                <blockquote className="font-serif text-[clamp(1.8rem,3.6vw,3rem)] italic leading-tight text-charcoal">
                  “{t.about.quote}”
                </blockquote>
                <div className="mt-4 h-px w-24 bg-brand" />
                <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-grey">
                  {t.about.quoteNote}
                </figcaption>
              </figure>
            </Reveal>

            {/* Principles */}
            <div className="mt-12 grid gap-px overflow-hidden border border-charcoal/15 bg-charcoal/15 sm:grid-cols-3">
              {t.about.principles.map((p, i) => (
                <Reveal
                  key={p.t}
                  delay={0.08 * i}
                  className="bg-ivory p-6 transition-colors hover:bg-white"
                >
                  <span className="font-display text-xs tracking-[0.3em] text-brass">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-charcoal">
                    {p.t}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                    {p.d}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
