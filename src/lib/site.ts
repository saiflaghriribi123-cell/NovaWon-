export const site = {
  name: "NovaWon",
  nameAr: "نوفا ون",
  tagline: "Web Studio & Digital Portfolio",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://novawon.ma",
  localeDefault: "ar" as const,
  phoneDisplay: "+212 6 93 43 78 25",
  phoneLocal: "06 93 43 78 25",
  phoneTel: "+212693437825",
  whatsappNumber: "212693437825",
  whatsapp: "https://wa.me/212693437825",
  email: "saiflaghriribi123@gmail.com",
  github: "https://github.com/saiflaghriribi123-cell",
  location: {
    city: "Rabat",
    cityAr: "الرباط",
    cityFr: "Rabat",
    country: "Morocco",
    countryAr: "المغرب",
    countryFr: "Maroc",
    countryCode: "MA",
    region: "Rabat-Salé-Kénitra",
  },
} as const;

export function whatsappUrl(message: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Node.js",
] as const;
