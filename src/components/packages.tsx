"use client";

import { whatsappUrl } from "@/lib/site";
import { useInquiry } from "@/components/inquiry-provider";
import { useLocale } from "@/components/locale-provider";

export function Packages() {
  const { t } = useLocale();
  const { requestPackage } = useInquiry();

  return (
    <section
      id="packages"
      className="scroll-mt-24 border-t border-white/6 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.22em] text-emerald-300/80 uppercase">
          {t.packages.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
          {t.packages.title}
        </h2>
        <p className="mt-3 max-w-2xl text-white/62">{t.packages.sub}</p>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {t.packages.items.map((item) => {
            const featured = item.id === "business";
            const message = `${t.whatsapp.packageIntro} ${item.name}.`;
            return (
              <article
                key={item.id}
                className={`flex flex-col rounded-3xl border p-6 ${
                  featured
                    ? "border-emerald-300/35 bg-emerald-300/8"
                    : "border-white/8 bg-white/3"
                }`}
              >
                {featured ? (
                  <p className="mb-3 w-fit rounded-full bg-emerald-300 px-3 py-1 text-xs font-semibold text-[#062018]">
                    {t.packages.featured}
                  </p>
                ) : null}
                <h3 className="font-display text-2xl font-semibold text-white">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  {item.description}
                </p>
                <p className="mt-5 text-sm text-white/50">{t.packages.from}</p>
                <p className="font-display text-4xl font-semibold text-emerald-200">
                  {item.price}{" "}
                  <span className="text-lg text-white/60">
                    {t.packages.currency}
                  </span>
                </p>
                <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm text-white/70">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="text-emerald-300">▸</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => requestPackage(item.id)}
                    className="rounded-full bg-emerald-300 px-4 py-3 text-sm font-semibold text-[#062018] transition hover:bg-emerald-200"
                  >
                    {t.packages.cta}
                  </button>
                  <a
                    href={whatsappUrl(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/12 px-4 py-3 text-center text-sm font-semibold text-white/80 transition hover:border-emerald-200/30 hover:text-white"
                  >
                    WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
