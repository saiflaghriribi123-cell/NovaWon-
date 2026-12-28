import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Manrope, Outfit } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { dictionaries } from "@/lib/i18n";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const copy = dictionaries.ar;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: copy.metaTitle,
    template: `%s · ${site.name}`,
  },
  description: copy.metaDescription,
  applicationName: site.name,
  keywords: [
    "NovaWon",
    "نوفا ون",
    "web studio Morocco",
    "création site web Rabat",
    "مواقع ويب المغرب",
    "e-commerce Maroc",
    "Next.js",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
    languages: {
      ar: "/",
      fr: "/",
      en: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_MA",
    alternateLocale: ["fr_MA", "en_US"],
    url: site.url,
    siteName: site.name,
    title: copy.metaTitle,
    description: copy.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: copy.metaTitle,
    description: copy.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#070b0a",
  width: "device-width",
  initialScale: 1,
};

const localeBootScript = `
(function () {
  try {
    var stored = localStorage.getItem("novawon-locale");
    var locale = stored === "fr" || stored === "en" || stored === "ar" ? stored : "ar";
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${outfit.variable} ${manrope.variable} ${ibmArabic.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
