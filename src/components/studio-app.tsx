"use client";

import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { InquiryProvider } from "@/components/inquiry-provider";
import { LocaleProvider, useLocale } from "@/components/locale-provider";
import { Packages } from "@/components/packages";
import { Portfolio } from "@/components/portfolio";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

function StudioShell() {
  const { t } = useLocale();

  return (
    <InquiryProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-emerald-300 focus:px-4 focus:py-2 focus:text-[#062018]"
      >
        {t.skip}
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Portfolio />
        <Services />
        <Packages />
        <Contact />
      </main>
      <SiteFooter />
    </InquiryProvider>
  );
}

export function StudioApp() {
  return (
    <LocaleProvider>
      <StudioShell />
    </LocaleProvider>
  );
}
