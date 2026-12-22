"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useLang } from "@/lib/i18n";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { t, lang } = useLang();
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const words = t.hero.headline.split(" ");

  const marqueeItems = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="flex items-center">
      <span className="px-8 text-[11px] uppercase tracking-[0.3em] text-white/55">
        {t.hero.marquee}
      </span>
      <span className="size-1.5 rotate-45 bg-brass" aria-hidden />
    </span>
  ));

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative h-[100svh] min-h-[620px] overflow-hidden bg-ink"
    >
      {/* Cinematic image reveal */}
      <motion.div
        className="absolute inset-x-0 -top-[8%] h-[116%]"
        initial={{ opacity: 0, scale: reduce ? 1 : 1.14 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        style={reduce ? undefined : { y: imgY }}
      >
        <motion.div className="size-full" style={{ scale: imgScale }}>
          <Image
            src="/images/hero-villa.jpg"
            alt={t.hero.imageAlt}
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent rtl:bg-gradient-to-l" />

      {/* Decorative geometry — echoes the logo */}
      <svg
        className="pointer-events-none absolute -right-32 -top-32 size-[560px] opacity-[0.22] rtl:-left-32 rtl:right-auto"
        viewBox="0 0 560 560"
        fill="none"
        aria-hidden
      >
        <circle cx="280" cy="280" r="279" stroke="#C8A45D" strokeWidth="1" />
        <circle cx="180" cy="200" r="90" stroke="#C8A45D" strokeWidth="1" />
        <circle cx="380" cy="360" r="60" stroke="#C8A45D" strokeWidth="1" />
        {Array.from({ length: 14 }, (_, i) => (
          <line
            key={i}
            x1={-100 + i * 40}
            y1="560"
            x2={160 + i * 40}
            y2="0"
            stroke="#C8A45D"
            strokeWidth="0.75"
          />
        ))}
      </svg>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="absolute inset-0 z-10 flex flex-col justify-end pb-28 md:justify-center md:pb-0"
      >
        <div className="mx-auto w-full max-w-[1600px] px-5 md:px-10">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.35em] text-white/70"
          >
            <span className="h-px w-10 bg-brand md:w-16" />
            {t.hero.eyebrow}
          </motion.p>

          <h1 className="max-w-5xl font-display text-[clamp(2.6rem,8vw,7rem)] font-bold leading-[0.98] text-white">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-top">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.85 + i * 0.09,
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span
                    className={
                      lang === "en" && i === words.length - 1
                        ? "font-serif font-normal italic text-brass"
                        : ""
                    }
                  >
                    {word}
                  </span>
                  {i < words.length - 1 && "\u00A0"}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.9 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
          >
            {t.hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.55, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="#projects"
              className="group relative overflow-hidden bg-brand px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              <span className="relative z-10 transition-colors group-hover:text-white">
                {t.hero.primary}
              </span>
              <span className="absolute inset-0 -translate-x-full bg-white/15 transition-transform duration-500 group-hover:translate-x-0" />
            </Link>
            <Link
              href="#contact"
              className="border border-white/35 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white hover:bg-white hover:text-ink"
            >
              {t.hero.secondary}
            </Link>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-28 end-6 hidden flex-col items-center gap-3 md:flex md:bottom-24 lg:end-10"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 [writing-mode:vertical-rl]">
            {t.hero.scroll}
          </span>
          <span className="relative block h-16 w-px overflow-hidden bg-white/20">
            <span className="scroll-cue-line absolute inset-0 block bg-brass" />
          </span>
        </motion.div>
      </motion.div>

      {/* Bottom marquee */}
      <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-white/10 bg-ink/50 backdrop-blur-sm">
        <div className="marquee-track py-3">
          {marqueeItems}
          {marqueeItems}
        </div>
      </div>
    </section>
  );
}
