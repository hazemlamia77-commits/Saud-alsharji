"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { projects, type ProjectId } from "@/lib/data";
import Reveal from "./Reveal";

export default function Projects() {
  const { t, isRTL } = useLang();
  const [openId, setOpenId] = useState<ProjectId | null>(null);
  const [imgIndex, setImgIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef(0);

  const active = projects.find((p) => p.id === openId) ?? null;
  const activeText = openId ? t.projects.items[openId] : null;

  const close = useCallback(() => {
    setOpenId(null);
    setImgIndex(0);
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (!active) return;
      setImgIndex((i) =>
        (i + dir + active.images.length) % active.images.length
      );
    },
    [active]
  );

  /* keyboard + scroll lock */
  useEffect(() => {
    if (!openId) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(isRTL ? -1 : 1);
      if (e.key === "ArrowLeft") step(isRTL ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openId, close, step, isRTL]);

  return (
    <section id="projects" className="relative bg-ink py-24 text-white md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        {/* Header */}
        <div className="grid gap-6 border-b border-white/15 pb-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-brass">
              <span className="h-px w-8 bg-brand" />
              {t.projects.label}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-8">
            <h2 className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-bold leading-[1.06]">
              {t.projects.title}
            </h2>
            <p className="mt-4 max-w-2xl text-white/60">{t.projects.intro}</p>
          </Reveal>
        </div>

        {/* Editorial grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-12 md:gap-6">
          {projects.map((project, i) => {
            const text = t.projects.items[project.id];
            const wide = i % 2 === 0;
            return (
              <Reveal
                key={project.id}
                delay={0.06 * i}
                className={wide ? "md:col-span-7" : "md:col-span-5 md:mt-14"}
              >
                <button
                  onClick={() => {
                    setOpenId(project.id);
                    setImgIndex(0);
                  }}
                  className="group relative block w-full overflow-hidden text-start"
                  aria-label={`${t.projects.view}: ${text.name}`}
                >
                  <div
                    className={`relative overflow-hidden bg-charcoal ${
                      wide ? "aspect-[16/10]" : "aspect-[4/3.4]"
                    }`}
                  >
                    <Image
                      src={project.images[0]}
                      alt={text.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 58vw"
                      className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-75" />

                    {/* index */}
                    <span className="absolute top-5 end-5 font-display text-xs tracking-[0.3em] text-white/70">
                      0{i + 1}
                    </span>

                    {/* content */}
                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-brass">
                        {text.tag}
                      </span>
                      <h3 className="mt-2 font-display text-[clamp(1.7rem,3.4vw,3rem)] font-bold leading-none text-white">
                        {text.name}
                      </h3>
                      <div className="mt-3 h-px w-12 bg-brand transition-all duration-700 group-hover:w-24" />
                      <p className="mt-3 hidden max-w-md text-sm leading-relaxed text-white/70 opacity-0 transition-all duration-700 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 md:block">
                        {text.blurb}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/85">
                        {t.projects.view}
                        <span
                          aria-hidden
                          className="inline-block transition-transform duration-500 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* ——— Lightbox ——— */}
      <AnimatePresence>
        {active && activeText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink/97 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={activeText.name}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
            }}
          >
            {/* top bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-10">
              <div>
                <p className="font-display text-lg font-semibold md:text-xl">
                  {activeText.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-brass">
                  {activeText.tag}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-display text-xs tracking-[0.25em] text-white/50">
                  {String(imgIndex + 1).padStart(2, "0")} /{" "}
                  {String(active.images.length).padStart(2, "0")}
                </span>
                <button
                  ref={closeRef}
                  onClick={close}
                  className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-brand hover:bg-brand"
                  aria-label={t.projects.close}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M1 1L13 13M13 1L1 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* image stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 md:px-20">
              {active.images.length > 1 && (
                <>
                  <button
                    onClick={() => step(-1)}
                    className="absolute start-3 z-10 flex size-12 items-center justify-center rounded-full border border-white/25 bg-ink/60 text-white transition hover:border-brass hover:text-brass md:start-8"
                    aria-label={t.projects.previous}
                  >
                    {isRTL ? "→" : "←"}
                  </button>
                  <button
                    onClick={() => step(1)}
                    className="absolute end-3 z-10 flex size-12 items-center justify-center rounded-full border border-white/25 bg-ink/60 text-white transition hover:border-brass hover:text-brass md:end-8"
                    aria-label={t.projects.next}
                  >
                    {isRTL ? "←" : "→"}
                  </button>
                </>
              )}

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${active.id}-${imgIndex}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full max-h-[72vh] w-full max-w-6xl"
                >
                  <Image
                    src={active.images[imgIndex]}
                    alt={activeText.alt}
                    fill
                    sizes="90vw"
                    className="lightbox-img object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* caption */}
            <div className="border-t border-white/10 px-5 py-5 md:px-10">
              <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-white/65 md:text-base">
                {activeText.blurb}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
