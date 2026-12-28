export const projectCategories = [
  "all",
  "ecommerce",
  "business",
  "dashboards",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectFilter = Exclude<ProjectCategory, "all">;

export type Project = {
  id: string;
  category: ProjectFilter;
  href: string;
  image: string;
  imageAlt: string;
  year: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "nour-beauty",
    category: "ecommerce",
    href: "https://nour-beauty.apps.grok.bot",
    image: "/projects/nour-beauty.jpg",
    imageAlt: "Nour Beauty Moroccan K-Beauty storefront",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO AR/FR"],
  },
  {
    id: "dar-aljibs",
    category: "business",
    href: "https://dar-aljibs.apps.grok.bot",
    image: "/projects/dar-aljibs.jpg",
    imageAlt: "Dar Al-Jibs Moroccan gypsum craftsman showcase",
    year: "2026",
    stack: ["Next.js", "WhatsApp", "Quote flow"],
  },
  {
    id: "proplafond",
    category: "business",
    href: "https://proplafond.apps.grok.bot",
    image: "/projects/proplafond.jpg",
    imageAlt: "ProPlafond BA13 and Armstrong ceilings showcase",
    year: "2026",
    stack: ["Next.js", "Pricing calculator", "WhatsApp"],
  },
  {
    id: "venturely",
    category: "dashboards",
    href: "https://github.com/saiflaghriribi123-cell/venturely",
    image: "/projects/venturely.svg",
    imageAlt: "Venturely real-time cryptocurrency market dashboard",
    year: "2026",
    stack: ["JavaScript", "WebSocket", "Binance", "Charts"],
  },
  {
    id: "fashion-zayyan",
    category: "ecommerce",
    href: "https://github.com/saiflaghriribi123-cell/fashion-zayyan",
    image: "/projects/fashion-zayyan.svg",
    imageAlt: "Fashion Zayyan Moroccan fashion storefront",
    year: "2026",
    stack: ["Next.js", "Supabase", "PostgreSQL"],
  },
];
