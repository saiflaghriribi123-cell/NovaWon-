"use client";

import { useState } from "react";
import { locales, localeMeta } from "@/lib/i18n";
import { site, whatsappUrl } from "@/lib/site";
import { useLocale } from "@/components/locale-provider";

const links = [
  { href: "#work", key: "work" as const },
  { href: "#services", key: "services" as const },
  { href: "#packages", key: "packages" as const },
  { href: "#contact", key: "contact" as const },
];

export function SiteHeader() {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#070b0a]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-400/12 ring-1 ring-emerald-300/25">
            <span className="font-display text-lg font-semibold text-emerald-300">
              N
            </span>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold tracking-wide text-white">
              {site.name}
            </span>
            <span className="block text-[11px] text-emerald-100/55">
              {locale === "ar" ? "نوفا ون · الرباط" : "Rabat · Remote"}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-emerald-200"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex rounded-full border border-white/10 bg-white/4 p-1"
            role="group"
            aria-label="Language"
          >
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setLocale(code);
                  setOpen(false);
                }}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  locale === code
                    ? "bg-emerald-300 text-[#062018]"
                    : "text-white/70 hover:text-white"
                }`}
                aria-pressed={locale === code}
              >
                {localeMeta[code].label}
              </button>
            ))}
          </div>

          <a
            href={whatsappUrl(t.whatsapp.greeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-emerald-300 px-4 py-2 text-sm font-semibold text-[#062018] transition hover:bg-emerald-200 sm:inline-flex"
          >
            WhatsApp
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            <span className="sr-only">{open ? t.nav.close : t.nav.menu}</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-4 bg-white" />
              <span className="block h-0.5 w-4 bg-white" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/8 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm text-white/80">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 hover:bg-white/5"
              >
                {t.nav[link.key]}
              </a>
            ))}
            <a
              href={whatsappUrl(t.whatsapp.greeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-emerald-300 px-4 py-2 text-center font-semibold text-[#062018]"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
