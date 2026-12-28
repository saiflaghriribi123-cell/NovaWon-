"use client";

import { stack } from "@/lib/site";
import { useLocale } from "@/components/locale-provider";

export function Services() {
  const { t } = useLocale();

  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-white/6 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.22em] text-emerald-300/80 uppercase">
          {t.services.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
          {t.services.title}
        </h2>
        <p className="mt-3 max-w-2xl text-white/62">{t.services.sub}</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {t.services.items.map((item, index) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/8 bg-white/3 p-6"
            >
              <p className="font-display text-sm text-emerald-200/70">
                0{index + 1}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-white/62">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-white/8 bg-[#0d1412] p-6">
          <p className="text-sm font-medium text-white/70">
            {t.services.stackLabel}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full bg-emerald-300/10 px-3 py-1.5 text-sm text-emerald-100 ring-1 ring-emerald-300/15"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
