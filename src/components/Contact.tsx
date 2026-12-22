"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { contact } from "@/lib/data";
import Reveal from "./Reveal";

type FormState = {
  name: string;
  phone: string;
  type: "design" | "engineering" | "supervision" | "general";
  desc: string;
};

export default function Contact() {
  const { t, lang } = useLang();
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    type: "design",
    desc: "",
  });
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);

  /* Prefill the service chosen in the Services section */
  useEffect(() => {
    try {
      const s = window.sessionStorage.getItem("sab-service");
      if (
        s === "design" ||
        s === "engineering" ||
        s === "supervision" ||
        s === "general"
      ) {
        setForm((f) => ({ ...f, type: s }));
        window.sessionStorage.removeItem("sab-service");
      }
    } catch {
      /* ignore */
    }
  }, []);

  const set = (k: keyof FormState, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError(true);
      return;
    }
    setError(false);

    const typeLabel = t.contact.form.types[form.type];
    const message = [
      lang === "ar"
        ? "السلام عليكم، أودّ إرسال طلب مشروع إلى مكتب سعود الشرجي:"
        : "Hello Saud Alsharji Bureau, I would like to send a project inquiry:",
      "",
      `${t.contact.form.name}: ${form.name}`,
      `${t.contact.form.phone}: ${form.phone}`,
      `${t.contact.form.type}: ${typeLabel}`,
      form.desc.trim()
        ? `${t.contact.form.description}:\n${form.desc.trim()}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `${contact.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  };

  const methods = [
    {
      label: t.contact.whatsapp,
      value: contact.phoneDisplay,
      href: contact.whatsapp,
      external: true,
    },
    {
      label: t.contact.call,
      value: contact.phoneDisplay,
      href: contact.tel,
      external: false,
    },
    {
      label: t.contact.instagram,
      value: contact.instagramHandle,
      href: contact.instagram,
      external: true,
    },
  ];

  const f = t.contact.form;

  return (
    <section
      id="contact"
      className="grain relative overflow-hidden bg-ink py-24 text-white md:py-36"
    >
      <div className="blueprint-grid absolute inset-0 opacity-40" />
      <div className="absolute -end-40 top-1/4 size-[520px] rounded-full border border-brass/15" />
      <div className="absolute -end-16 top-1/3 size-[300px] rounded-full border border-brass/10" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-14 md:grid-cols-12 md:gap-16">
          {/* Left — CTA + details */}
          <div className="md:col-span-5">
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-brass">
                <span className="h-px w-8 bg-brand" />
                {t.contact.label}
              </p>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4.6vw,3.8rem)] font-bold leading-[1.04]">
                {t.contact.title}
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-white/65">
                {t.contact.intro}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-col gap-3">
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between bg-brand px-7 py-5 transition hover:bg-brand/85"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    {t.contact.whatsapp}
                  </span>
                  <span className="font-display text-sm tracking-widest" dir="ltr">
                    {contact.phoneDisplay}
                  </span>
                </a>

                {methods.slice(1).map((m) => (
                  <a
                    key={m.label}
                    href={m.href}
                    target={m.external ? "_blank" : undefined}
                    rel={m.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between border border-white/20 px-7 py-5 transition hover:border-brass"
                  >
                    <span className="text-[11px] uppercase tracking-[0.2em] text-white/70 transition group-hover:text-white">
                      {m.label}
                    </span>
                    <span
                      className="font-display text-sm tracking-widest text-brass"
                      dir="ltr"
                    >
                      {m.value}
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
                  {t.contact.visit}
                </p>
                <p className="mt-3 text-lg leading-snug text-white/90">
                  {lang === "ar"
                    ? contact.addressLine.ar
                    : contact.addressLine.en}
                </p>
                <p className="text-lg text-white/60" dir="ltr">
                  {lang === "ar"
                    ? contact.addressCity.ar
                    : contact.addressCity.en}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right — inquiry form */}
          <Reveal delay={0.12} className="md:col-span-6 md:col-start-7">
            <form
              onSubmit={onSubmit}
              noValidate
              className="border border-white/12 bg-ink-2/80 p-6 backdrop-blur-sm md:p-10"
            >
              <p className="mb-8 flex items-center justify-between border-b border-white/10 pb-4 text-[11px] uppercase tracking-[0.3em] text-white/70">
                {f.title}
                <span className="text-brass">◆</span>
              </p>

              <div className="grid gap-7 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-grey-2">
                    {f.name}
                  </span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder={f.namePh}
                    className="w-full border-b border-white/20 bg-transparent py-3 text-[15px] text-white outline-none transition placeholder:text-white/25 focus:border-brass"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-grey-2">
                    {f.phone}
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder={f.phonePh}
                    className="w-full border-b border-white/20 bg-transparent py-3 text-[15px] text-white outline-none transition placeholder:text-white/25 focus:border-brass"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-grey-2">
                    {f.type}
                  </span>
                  <div className="relative">
                    <select
                      name="type"
                      value={form.type}
                      onChange={(e) => set("type", e.target.value)}
                      className="w-full appearance-none border-b border-white/20 bg-transparent py-3 text-[15px] text-white outline-none transition focus:border-brass"
                    >
                      <option value="design" className="bg-ink text-white">
                        {f.types.design}
                      </option>
                      <option value="engineering" className="bg-ink text-white">
                        {f.types.engineering}
                      </option>
                      <option value="supervision" className="bg-ink text-white">
                        {f.types.supervision}
                      </option>
                      <option value="general" className="bg-ink text-white">
                        {f.types.general}
                      </option>
                    </select>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute end-1 top-1/2 -translate-y-1/2 text-brass"
                    >
                      ▼
                    </span>
                  </div>
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-grey-2">
                    {f.description}
                  </span>
                  <textarea
                    name="description"
                    rows={4}
                    value={form.desc}
                    onChange={(e) => set("desc", e.target.value)}
                    placeholder={f.descriptionPh}
                    className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-[15px] leading-relaxed text-white outline-none transition placeholder:text-white/25 focus:border-brass"
                  />
                </label>
              </div>

              {error && (
                <p className="mt-5 text-sm text-brand" role="alert">
                  {f.required}
                </p>
              )}

              <button
                type="submit"
                className="mt-8 w-full bg-ivory px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition hover:bg-brand hover:text-white"
              >
                {f.submit}
              </button>

              <AnimatePresence>
                {sent && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden border-s-2 border-brand bg-white/5 px-4 py-3 text-sm text-white/80"
                    role="status"
                  >
                    {f.success}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
