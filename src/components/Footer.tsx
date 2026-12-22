"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { contact, navLinks } from "@/lib/data";

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <span className="relative block size-14 overflow-hidden rounded-sm ring-1 ring-white/20">
                <Image
                  src="/logo.jpg"
                  alt="Saud Alsharji Bureau logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-display text-base font-bold uppercase tracking-[0.18em]">
                  {lang === "ar" ? (
                    <>مكتب سعود الشرجي</>
                  ) : (
                    <>
                      Saud Alsharji <span className="text-brand">Bureau</span>
                    </>
                  )}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-grey-2">
                  {t.nav.brandRole}
                </p>
              </div>
            </div>
            <p className="mt-6 font-serif text-2xl italic text-brass">
              “{t.footer.tagline}”
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/50">
              {t.footer.description}
            </p>
          </div>

          {/* Navigate */}
          <nav className="md:col-span-3" aria-label={t.footer.navigate}>
            <p className="mb-5 text-[11px] uppercase tracking-[0.3em] text-white/40">
              {t.footer.navigate}
            </p>
            <ul className="space-y-3">
              {navLinks.map(({ id, key }) => (
                <li key={id}>
                  <Link
                    href={`#${id}`}
                    className="text-sm text-white/70 transition hover:text-brass"
                  >
                    {t.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Reach us */}
          <div className="md:col-span-4">
            <p className="mb-5 text-[11px] uppercase tracking-[0.3em] text-white/40">
              {t.footer.reach}
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={contact.tel}
                  dir="ltr"
                  className="text-white/70 transition hover:text-brass"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 transition hover:text-brass"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 transition hover:text-brass"
                >
                  {contact.instagramHandle}
                </a>
              </li>
              <li className="pt-2 text-white/50">
                {lang === "ar" ? contact.addressLine.ar : contact.addressLine.en}
                <br />
                {lang === "ar" ? contact.addressCity.ar : contact.addressCity.en}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.15em] text-white/40 sm:flex-row">
          <p>{t.footer.rights}</p>
          <a
            href="#top"
            className="flex items-center gap-2 transition hover:text-brass"
          >
            {t.footer.backToTop}
            <span aria-hidden>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
