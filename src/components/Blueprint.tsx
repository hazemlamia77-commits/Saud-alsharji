"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLang } from "@/lib/i18n";
import BlueprintScene, { type MaterialKey } from "./BlueprintScene";

const materialAuto = (p: number): MaterialKey =>
  p < 0.86 ? "stone" : p < 0.93 ? "glass" : "concrete";

function PhaseCaption({
  progress,
  range,
  title,
  desc,
}: {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  title: string;
  desc: string;
}) {
  const opacity = useTransform(
    progress,
    [range[0], range[1], range[2], range[3]],
    [0, 1, 1, 0]
  );
  const y = useTransform(progress, [range[0], range[3]], [24, -16]);
  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none col-start-1 row-start-1 max-w-md"
    >
      <p className="font-display text-lg font-semibold tracking-wide text-white md:text-2xl">
        {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-white/60 md:text-base">
        {desc}
      </p>
    </motion.div>
  );
}

export default function Blueprint() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [material, setMaterial] = useState<MaterialKey>("stone");
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const manualRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /* Lazy-mount the 3D scene right before it enters the viewport */
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          setInView(true);
        } else {
          setInView(false);
        }
      },
      { rootMargin: "600px 0px 600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Auto-advance the facade material during the final phase, unless the visitor picked one */
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!manualRef.current) {
      const next = materialAuto(v);
      setMaterial((prev) => (prev === next ? prev : next));
    }
  });

  const pickMaterial = (m: MaterialKey) => {
    manualRef.current = true;
    setMaterial(m);
  };

  const railScale = useTransform(scrollYProgress, [0, 1], [0.02, 1]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const { t: bp } = { t: t.blueprint };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative h-[260vh] bg-ink text-white md:h-[320vh]"
      aria-label={bp.title}
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* backdrop */}
        <div className="blueprint-grid absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(23,24,28,0.85)_100%)]" />

        {/* 3D canvas (lazy) */}
        {mounted && (
          <BlueprintScene progress={scrollYProgress} materialKey={material} />
        )}

        {/* section header */}
        <div className="absolute inset-x-0 top-0 z-10 mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-brass">
              <span className="h-px w-8 bg-brass" />
              {bp.label}
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight md:text-5xl">
              {bp.title}
            </h2>
            <p className="mt-3 hidden max-w-md text-sm text-white/55 md:block">
              {bp.intro}
            </p>
          </motion.div>
        </div>

        {/* pointer hint */}
        <motion.p
          style={{ opacity: hintOpacity }}
          className="absolute end-6 top-28 z-10 hidden text-[10px] uppercase tracking-[0.25em] text-white/40 lg:block"
        >
          {bp.hint}
        </motion.p>

        {/* progress rail */}
        <div className="absolute end-0 top-0 z-10 h-full w-px bg-white/10">
          <motion.div
            style={{ scaleY: railScale }}
            className="h-full w-full origin-top bg-gradient-to-b from-brass to-brand"
          />
        </div>

        {/* phase captions + material chips */}
        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1600px] px-5 pb-8 md:px-10 md:pb-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="grid flex-1">
              <PhaseCaption
                progress={scrollYProgress}
                range={[-0.05, 0, 0.28, 0.36]}
                title={bp.phases[0].t}
                desc={bp.phases[0].d}
              />
              <PhaseCaption
                progress={scrollYProgress}
                range={[0.4, 0.48, 0.62, 0.7]}
                title={bp.phases[1].t}
                desc={bp.phases[1].d}
              />
              <PhaseCaption
                progress={scrollYProgress}
                range={[0.76, 0.84, 1.01, 1.02]}
                title={bp.phases[2].t}
                desc={bp.phases[2].d}
              />
            </div>

            {/* material showcase */}
            <div className="shrink-0">
              <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-white/45">
                {bp.materials}
              </p>
              <div className="flex gap-2">
                {(["stone", "glass", "concrete"] as MaterialKey[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => pickMaterial(m)}
                    aria-pressed={material === m}
                    className={`border px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] transition ${
                      material === m
                        ? "border-brass bg-brass/15 text-brass"
                        : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
                    }`}
                  >
                    {bp.materialNames[m]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
