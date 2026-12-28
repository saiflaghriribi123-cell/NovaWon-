"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/lib/projects";
import { useLocale } from "@/components/locale-provider";

const filters: ProjectCategory[] = ["all", "ecommerce", "business", "dashboards"];

export function Portfolio() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <section id="work" className="scroll-mt-24 border-t border-white/6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.22em] text-emerald-300/80 uppercase">
          {t.work.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
          {t.work.title}
        </h2>
        <p className="mt-3 max-w-2xl text-white/62">{t.work.sub}</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                filter === item
                  ? "bg-emerald-300 text-[#062018]"
                  : "border border-white/10 text-white/70 hover:border-emerald-200/30 hover:text-white"
              }`}
            >
              {t.work.filters[item]}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {visible.map((project) => {
            const copy = t.work.projects[project.id];
            const isRepo = project.href.includes("github.com");
            return (
              <article
                key={project.id}
                className="group overflow-hidden rounded-3xl border border-white/8 bg-[#0d1412] transition hover:border-emerald-300/25"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#101816]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-col gap-4 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs tracking-wide text-emerald-200/70">
                        {copy.category} · {project.year}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                        {copy.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm leading-7 text-white/64">
                    {copy.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/8 px-2.5 py-1 text-[11px] text-white/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-200 hover:text-emerald-100"
                  >
                    {isRepo ? t.work.repo : t.work.visit}
                    <span aria-hidden="true">↗</span>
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
