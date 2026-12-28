"use client";

import { whatsappUrl } from "@/lib/site";
import { useLocale } from "@/components/locale-provider";

export function Hero() {
  const { t } = useLocale();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(52,211,153,0.16),transparent_42%),radial-gradient(circle_at_80%_20%,rgba(212,175,119,0.12),transparent_28%)]" />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/8 px-3 py-1.5 text-xs font-medium text-emerald-100">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
            </span>
            {t.hero.badge}
          </p>
          <h1 className="font-display text-4xl leading-[1.15] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
            {t.hero.sub}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(t.whatsapp.greeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-[#062018] transition hover:bg-emerald-200"
            >
              {t.hero.primary}
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-white/14 px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-200/40 hover:bg-white/4"
            >
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {t.hero.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/8 bg-white/3 px-4 py-4"
            >
              <dt className="font-display text-2xl font-semibold text-emerald-200">
                {metric.value}
              </dt>
              <dd className="mt-1 text-sm leading-6 text-white/60">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
