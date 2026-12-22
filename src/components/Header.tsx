"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { contact, navLinks } from "@/lib/data";

export default function Header() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-5 md:px-10">
          {/* Brand */}
          <Link
            href="#top"
            className="group flex items-center gap-3"
            aria-label="Saud Alsharji Bureau — home"
          >
            <span className="relative block size-11 shrink-0 overflow-hidden rounded-sm ring-1 ring-white/20 transition group-hover:ring-brass/70">
              <Image
                src="/logo.jpg"
                alt="Saud Alsharji Bureau logo"
                fill
                sizes="44px"
                className="object-cover"
              />
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[15px] font-bold uppercase tracking-[0.18em] text-white">
                {lang === "ar" ? (
                  <>مكتب سعود الشرجي</>
                ) : (
                  <>
                    Saud Alsharji <span className="text-brand">Bureau</span>
                  </>
                )}
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.32em] text-grey-2">
                {t.nav.brandRole}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map(({ id, key }) => (
              <Link
                key={id}
                href={`#${id}`}
                className={`relative text-[13px] uppercase tracking-[0.16em] transition-colors ${
                  active === id
                    ? "text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {t.nav[key]}
                <span
                  className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-brand transition-transform duration-500 ${
                    active === id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLang}
              className="rounded-full border border-white/25 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 transition hover:border-brass hover:text-brass"
              aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
            >
              {t.nav.switchLang}
            </button>

            <Link
              href="#contact"
              className="hidden bg-brand px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-brand/85 md:inline-block"
            >
              {t.nav.cta}
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/25 lg:hidden"
              aria-label={open ? t.nav.close : t.nav.menu}
              aria-expanded={open}
            >
              <span
                className={`block h-px w-5 bg-white transition-transform duration-300 ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-white transition-transform duration-300 ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink/97 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <nav
              className="flex flex-1 flex-col justify-center gap-2 px-8"
              aria-label="Mobile"
            >
              {navLinks.map(({ id, key }, i) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 * i + 0.1,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-white/10 py-4"
                  >
                    <span className="font-display text-xs tracking-[0.3em] text-brass">
                      0{i + 1}
                    </span>
                    <span className="font-display text-3xl font-semibold text-white transition group-hover:text-brand">
                      {t.nav[key]}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex flex-col gap-3 px-8 pb-10">
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="bg-brand px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white"
              >
                {t.nav.cta}
              </Link>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/25 px-6 py-4 text-center text-xs uppercase tracking-[0.2em] text-white/80"
              >
                WhatsApp · {contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
