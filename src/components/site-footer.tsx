"use client";

import { site } from "@/lib/site";
import { useLocale } from "@/components/locale-provider";

export function SiteFooter() {
  const { t } = useLocale();
  const year = 2026;

  return (
    <footer className="border-t border-white/8 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-lg font-semibold text-white">
            {site.name}
          </p>
          <p className="mt-2 max-w-md text-sm leading-7 text-white/55">
            {t.footer.blurb}
          </p>
        </div>
        <div className="text-sm text-white/45">
          <p>{t.footer.remote}</p>
          <p className="mt-1">
            © {year} {site.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
