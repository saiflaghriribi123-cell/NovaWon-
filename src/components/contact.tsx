"use client";

import { FormEvent, useState } from "react";
import { site, whatsappUrl } from "@/lib/site";
import { useInquiry } from "@/components/inquiry-provider";
import { useLocale } from "@/components/locale-provider";

export function Contact() {
  const { t } = useLocale();
  const { selectedPackage, setSelectedPackage } = useInquiry();
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError(t.contact.required);
      return;
    }

    const businessLabel =
      t.contact.businessTypes.find((item) => item.id === business)?.label ??
      business;
    const packageLabel =
      t.contact.packages.find((item) => item.id === selectedPackage)?.label ??
      selectedPackage;

    const lines = [
      t.whatsapp.formIntro,
      `${t.contact.name}: ${name.trim()}`,
      businessLabel ? `${t.contact.business}: ${businessLabel}` : null,
      packageLabel ? `${t.contact.package}: ${packageLabel}` : null,
      `${t.contact.message}: ${message.trim()}`,
    ].filter(Boolean);

    setError("");
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/6 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-emerald-300/80 uppercase">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 max-w-xl text-white/62">{t.contact.sub}</p>

          <form
            onSubmit={onSubmit}
            className="mt-8 grid min-w-0 gap-4 overflow-hidden rounded-3xl border border-white/8 bg-white/3 p-5 sm:p-6"
          >
            <label className="grid gap-2 text-sm text-white/75">
              {t.contact.name}
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="rounded-2xl border border-white/10 bg-[#0b1210] px-4 py-3 text-white outline-none ring-emerald-300/40 placeholder:text-white/30 focus:ring-2"
                autoComplete="name"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid min-w-0 gap-2 text-sm text-white/75">
                {t.contact.business}
                <select
                  value={business}
                  onChange={(event) => setBusiness(event.target.value)}
                  className="w-full min-w-0 max-w-full rounded-2xl border border-white/10 bg-[#0b1210] px-4 py-3 text-white outline-none ring-emerald-300/40 focus:ring-2"
                >
                  <option value="">{t.contact.businessPlaceholder}</option>
                  {t.contact.businessTypes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid min-w-0 gap-2 text-sm text-white/75">
                {t.contact.package}
                <select
                  value={selectedPackage}
                  onChange={(event) => setSelectedPackage(event.target.value)}
                  className="w-full min-w-0 max-w-full rounded-2xl border border-white/10 bg-[#0b1210] px-4 py-3 text-white outline-none ring-emerald-300/40 focus:ring-2"
                >
                  <option value="">{t.contact.packagePlaceholder}</option>
                  {t.contact.packages.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="grid gap-2 text-sm text-white/75">
              {t.contact.message}
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={t.contact.messagePlaceholder}
                rows={5}
                className="resize-y rounded-2xl border border-white/10 bg-[#0b1210] px-4 py-3 text-white outline-none ring-emerald-300/40 placeholder:text-white/30 focus:ring-2"
              />
            </label>

            {error ? <p className="text-sm text-rose-300">{error}</p> : null}

            <button
              type="submit"
              className="rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-[#062018] transition hover:bg-emerald-200"
            >
              {t.contact.submit}
            </button>
          </form>
        </div>

        <aside className="rounded-3xl border border-white/8 bg-[#0d1412] p-6">
          <h3 className="font-display text-xl font-semibold text-white">
            {t.contact.direct}
          </h3>
          <ul className="mt-6 grid gap-4 text-sm">
            <li>
              <p className="text-white/45">{t.contact.phone}</p>
              <a
                href={`tel:${site.phoneTel}`}
                className="mt-1 inline-block text-base text-emerald-100 hover:text-white"
                dir="ltr"
              >
                {site.phoneDisplay}
              </a>
              <p className="text-white/45">
                <span dir="ltr">{site.phoneLocal}</span>
              </p>
            </li>
            <li>
              <p className="text-white/45">{t.contact.whatsapp}</p>
              <a
                href={whatsappUrl(t.whatsapp.greeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-base text-emerald-100 hover:text-white"
                dir="ltr"
              >
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <p className="text-white/45">{t.contact.email}</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 inline-block break-all text-base text-emerald-100 hover:text-white"
                dir="ltr"
              >
                {site.email}
              </a>
            </li>
            <li>
              <p className="text-white/45">{t.contact.github}</p>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block break-all text-base text-emerald-100 hover:text-white"
                dir="ltr"
              >
                {site.github.replace("https://", "")}
              </a>
            </li>
            <li>
              <p className="text-white/45">{t.contact.location}</p>
              <p className="mt-1 text-base text-white/80">
                {t.contact.locationValue}
              </p>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
