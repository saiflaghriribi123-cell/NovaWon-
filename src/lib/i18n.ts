export const locales = ["ar", "fr", "en"] as const;
export type Locale = (typeof locales)[number];

export const localeMeta: Record<
  Locale,
  { label: string; native: string; dir: "rtl" | "ltr"; htmlLang: string }
> = {
  ar: { label: "AR", native: "العربية", dir: "rtl", htmlLang: "ar" },
  fr: { label: "FR", native: "Français", dir: "ltr", htmlLang: "fr" },
  en: { label: "EN", native: "English", dir: "ltr", htmlLang: "en" },
};

export const defaultLocale: Locale = "ar";
export const localeStorageKey = "novawon-locale";

export function isLocale(value: string | null | undefined): value is Locale {
  return locales.includes(value as Locale);
}

type Dictionary = {
  metaTitle: string;
  metaDescription: string;
  skip: string;
  nav: {
    work: string;
    services: string;
    packages: string;
    contact: string;
    menu: string;
    close: string;
  };
  hero: {
    badge: string;
    headline: string;
    sub: string;
    primary: string;
    secondary: string;
    metrics: { value: string; label: string }[];
  };
  work: {
    eyebrow: string;
    title: string;
    sub: string;
    filters: Record<"all" | "ecommerce" | "business" | "dashboards", string>;
    visit: string;
    repo: string;
    projects: Record<
      string,
      { title: string; category: string; description: string }
    >;
  };
  services: {
    eyebrow: string;
    title: string;
    sub: string;
    stackLabel: string;
    items: { title: string; description: string }[];
  };
  packages: {
    eyebrow: string;
    title: string;
    sub: string;
    from: string;
    currency: string;
    cta: string;
    featured: string;
    items: {
      id: "starter" | "business" | "ecommerce";
      name: string;
      price: string;
      description: string;
      features: string[];
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    sub: string;
    name: string;
    namePlaceholder: string;
    business: string;
    businessPlaceholder: string;
    package: string;
    packagePlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    required: string;
    direct: string;
    phone: string;
    whatsapp: string;
    email: string;
    github: string;
    location: string;
    locationValue: string;
    greeting: string;
    businessTypes: { id: string; label: string }[];
    packages: { id: string; label: string }[];
  };
  footer: {
    blurb: string;
    rights: string;
    remote: string;
  };
  whatsapp: {
    greeting: string;
    packageIntro: string;
    formIntro: string;
  };
};

export const dictionaries: Record<Locale, Dictionary> = {
  ar: {
    metaTitle: "NovaWon — استوديو ويب ومحفظة رقمية | الرباط",
    metaDescription:
      "نوفا ون — NovaWon: مواقع وتطبيقات ويب احترافية من الرباط، المغرب. متاجر إلكترونية، مواقع حرفيين، ولوحات تحكم بالعربية والفرنسية والإنجليزية.",
    skip: "تخطي إلى المحتوى",
    nav: {
      work: "الأعمال",
      services: "الخدمات",
      packages: "الباقات",
      contact: "تواصل",
      menu: "القائمة",
      close: "إغلاق",
    },
    hero: {
      badge: "متاحون لمشاريع جديدة · الرباط وعن بُعد",
      headline: "NovaWon — مواقع وتطبيقات ويب احترافية ترفع مبيعات مشروعك",
      sub: "استوديو ويب مغربي من الرباط. نصمم مواقع عرض، متاجر إلكترونية، ولوحات تحكم سريعة وواضحة للمقاولات في المغرب وللعملاء الدوليين.",
      primary: "تواصل عبر واتساب",
      secondary: "استكشف الأعمال",
      metrics: [
        { value: "5", label: "مشاريع حقيقية في المحفظة" },
        { value: "3", label: "لغات: العربية والفرنسية والإنجليزية" },
        { value: "DH", label: "أسعار واضحة بالدرهم" },
        { value: "MA", label: "الرباط · المغرب والعالم" },
      ],
    },
    work: {
      eyebrow: "المحفظة",
      title: "أعمال مختارة لمقاولات ومتاجر وتطبيقات",
      sub: "كل مشروع هنا منشور أو متاح على GitHub، مع مسار واضح للطلب أو المتابعة.",
      filters: {
        all: "الكل",
        ecommerce: "تجارة إلكترونية",
        business: "أعمال وحرف",
        dashboards: "لوحات وتطبيقات",
      },
      visit: "زيارة المشروع",
      repo: "عرض المستودع",
      projects: {
        "nour-beauty": {
          title: "Nour Beauty",
          category: "تجارة إلكترونية",
          description:
            "متجر مغربي للمكياج الكوري ومستحضرات التجميل، مع باقات حسب الفئة، لوحة إدارة، وتحسين محركات البحث بالعربية والفرنسية.",
        },
        "dar-aljibs": {
          title: "Dar Al-Jibs",
          category: "أعمال وحرف",
          description:
            "موقع عرض لمعلم الجبس المغربي: أسقف مستعارة، نقش بلدي، وطلب عرض ثمن فوري عبر واتساب.",
        },
        proplafond: {
          title: "ProPlafond",
          category: "أعمال وحرف",
          description:
            "موقع لأسقف BA13 وأرمسترونغ مع تسعير واضح بين 90 و120 درهم للمتر المربع وحاسبة تقديرية.",
        },
        venturely: {
          title: "Venturely",
          category: "لوحات وتطبيقات",
          description:
            "لوحة سوق للعملات الرقمية لحظياً عبر WebSocket من Binance، مع شموع يابانية وقائمة متابعة.",
        },
        "fashion-zayyan": {
          title: "Fashion Zayyan",
          category: "تجارة إلكترونية",
          description:
            "واجهة متجر أزياء مغربية متكاملة بالجلابات والقفاطين، مبنية بـ Next.js وSupabase.",
        },
      },
    },
    services: {
      eyebrow: "الخدمات",
      title: "من موقع العرض إلى التطبيق المخصص",
      sub: "نبني واجهات سريعة، لوحات إدارة، ومسارات طلب واضحة تناسب السوق المغربي.",
      stackLabel: "التقنيات",
      items: [
        {
          title: "مواقع عرض احترافية",
          description:
            "مواقع أنيقة للحرفيين والمقاولات والخدمات، بهوية واضحة ودعوة قوية للتواصل.",
        },
        {
          title: "متاجر إلكترونية ولوحات إدارة",
          description:
            "كتالوج، باقات، سلة، ولوحة تحكم لإدارة المنتجات والطلبات بالعربية والفرنسية.",
        },
        {
          title: "تطبيقات ويب ولوحات مخصصة",
          description:
            "لوحات متابعة، حاسبات أسعار، وتجارب تفاعلية حسب احتياج مشروعك.",
        },
        {
          title: "SEO تقني وأداء",
          description:
            "بيانات وصفية، خرائط موقع، سرعة تحميل، وهيكل صفحات جاهز لمحركات البحث.",
        },
      ],
    },
    packages: {
      eyebrow: "الباقات",
      title: "أسعار واضحة بالدرهم المغربي",
      sub: "اختر الباقة المناسبة، وسنؤكد النطاق النهائي بعد فهم مشروعك.",
      from: "ابتداءً من",
      currency: "درهم",
      cta: "اطلب هذه الباقة",
      featured: "الأكثر طلباً",
      items: [
        {
          id: "starter",
          name: "Starter Showcase",
          price: "1,500",
          description: "موقع عرض أنيق لمشروع أو حرفة، جاهز للجوال وللتواصل السريع.",
          features: [
            "صفحة رئيسية وأقسام أساسية",
            "تصميم متجاوب",
            "زر واتساب وبيانات التواصل",
            "أساس SEO تقني",
          ],
        },
        {
          id: "business",
          name: "Business Pro",
          price: "3,000",
          description: "موقع أعمال متكامل مع خدمات، أعمال منجزة، ومسار طلب عرض ثمن.",
          features: [
            "صفحات خدمات وأعمال",
            "نموذج تواصل أو واتساب جاهز",
            "نسختان لغويتان عند الحاجة",
            "تحسين الأداء والظهور",
          ],
        },
        {
          id: "ecommerce",
          name: "E-Commerce & Admin",
          price: "4,500",
          description: "متجر إلكتروني مع لوحة إدارة للمنتجات والطلبات.",
          features: [
            "كتالوج وباقات ومنتجات",
            "لوحة إدارة للمحتوى",
            "مسار طلب واضح للزبون",
            "SEO عربي/فرنسي حسب المشروع",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "التواصل",
      title: "لنبدأ مشروعك",
      sub: "املأ النموذج ليُفتح واتساب برسالة جاهزة، أو تواصل مباشرة.",
      name: "الاسم",
      namePlaceholder: "اسمك أو اسم المقاولة",
      business: "نوع النشاط",
      businessPlaceholder: "اختر نوع النشاط",
      package: "الباقة",
      packagePlaceholder: "اختر باقة",
      message: "الرسالة",
      messagePlaceholder: "صف مشروعك باختصار: الهدف، الصفحات، والموعد إن وجد.",
      submit: "إرسال عبر واتساب",
      required: "المرجو تعبئة الاسم والرسالة.",
      direct: "تواصل مباشر",
      phone: "الهاتف",
      whatsapp: "واتساب",
      email: "البريد",
      github: "GitHub",
      location: "الموقع",
      locationValue: "الرباط، المغرب — عن بُعد للمغرب والعملاء الدوليين",
      greeting: "مرحبا NovaWon، أرغب في مناقشة مشروع ويب.",
      businessTypes: [
        { id: "ecommerce", label: "تجارة إلكترونية" },
        { id: "crafts", label: "حرفة أو مقاولة" },
        { id: "services", label: "خدمات" },
        { id: "startup", label: "تطبيق أو لوحة" },
        { id: "other", label: "أخرى" },
      ],
      packages: [
        { id: "starter", label: "Starter Showcase" },
        { id: "business", label: "Business Pro" },
        { id: "ecommerce", label: "E-Commerce & Admin" },
        { id: "custom", label: "مشروع مخصص" },
      ],
    },
    footer: {
      blurb: "استوديو ويب من الرباط لبناء مواقع وتطبيقات تخدم البيع والثقة.",
      rights: "جميع الحقوق محفوظة.",
      remote: "الرباط · المغرب — خدمة عن بُعد",
    },
    whatsapp: {
      greeting: "مرحبا NovaWon، أرغب في مناقشة مشروع ويب.",
      packageIntro: "مرحبا NovaWon، أرغب في الاستفسار عن باقة",
      formIntro: "طلب جديد من موقع NovaWon",
    },
  },
  fr: {
    metaTitle: "NovaWon — Studio web & portfolio digital | Rabat",
    metaDescription:
      "NovaWon conçoit des sites et applications web professionnels depuis Rabat, Maroc : e-commerce, vitrines métiers et tableaux de bord en arabe, français et anglais.",
    skip: "Aller au contenu",
    nav: {
      work: "Projets",
      services: "Services",
      packages: "Offres",
      contact: "Contact",
      menu: "Menu",
      close: "Fermer",
    },
    hero: {
      badge: "Disponible pour de nouveaux projets · Rabat & remote",
      headline:
        "NovaWon — Sites et applications web professionnels qui font croître vos ventes",
      sub: "Studio web marocain basé à Rabat. Nous créons des vitrines, boutiques en ligne et tableaux de bord rapides pour les entreprises au Maroc et les clients internationaux.",
      primary: "Écrire sur WhatsApp",
      secondary: "Voir les projets",
      metrics: [
        { value: "5", label: "projets réels au portfolio" },
        { value: "3", label: "langues : arabe, français, anglais" },
        { value: "DH", label: "tarifs clairs en dirhams" },
        { value: "MA", label: "Rabat · Maroc & international" },
      ],
    },
    work: {
      eyebrow: "Portfolio",
      title: "Des projets livrés pour le commerce, l’artisanat et les apps",
      sub: "Chaque projet est en ligne ou disponible sur GitHub, avec un parcours clair vers la commande ou le contact.",
      filters: {
        all: "Tous",
        ecommerce: "E-commerce",
        business: "Métiers & artisanat",
        dashboards: "Dashboards & apps",
      },
      visit: "Voir le projet",
      repo: "Voir le dépôt",
      projects: {
        "nour-beauty": {
          title: "Nour Beauty",
          category: "E-commerce",
          description:
            "Boutique marocaine de K-Beauty et cosmétiques, avec packs par catégorie, tableau d’administration et SEO AR/FR.",
        },
        "dar-aljibs": {
          title: "Dar Al-Jibs",
          category: "Métiers & artisanat",
          description:
            "Vitrine pour un maître plâtrier marocain : plafonds, gypsy traditionnel et devis WhatsApp instantané.",
        },
        proplafond: {
          title: "ProPlafond",
          category: "Métiers & artisanat",
          description:
            "Vitrine BA13 et plafonds Armstrong, avec tarifs au m² entre 90 et 120 DH et un calculateur de devis.",
        },
        venturely: {
          title: "Venturely",
          category: "Dashboards & apps",
          description:
            "Tableau de marché crypto en temps réel via les WebSockets Binance, chandeliers et watchlist.",
        },
        "fashion-zayyan": {
          title: "Fashion Zayyan",
          category: "E-commerce",
          description:
            "Boutique de mode marocaine full-stack pour jellabas et caftans, construite avec Next.js et Supabase.",
        },
      },
    },
    services: {
      eyebrow: "Services",
      title: "De la vitrine au produit web sur mesure",
      sub: "Interfaces rapides, panneaux d’administration et parcours de commande adaptés au marché marocain.",
      stackLabel: "Stack",
      items: [
        {
          title: "Sites vitrines",
          description:
            "Sites élégants pour artisans, entreprises et services, avec une identité claire et un appel au contact.",
        },
        {
          title: "E-commerce & admin",
          description:
            "Catalogue, packs, panier et tableau de bord pour gérer produits et commandes en arabe et en français.",
        },
        {
          title: "Apps web & dashboards",
          description:
            "Tableaux de suivi, calculateurs de prix et expériences interactives selon votre besoin.",
        },
        {
          title: "SEO technique & performance",
          description:
            "Métadonnées, sitemap, vitesse de chargement et structure prête pour les moteurs de recherche.",
        },
      ],
    },
    packages: {
      eyebrow: "Offres",
      title: "Des tarifs transparents en dirhams",
      sub: "Choisissez l’offre adaptée. Le périmètre final est confirmé après un premier échange.",
      from: "À partir de",
      currency: "DH",
      cta: "Demander cette offre",
      featured: "Le plus demandé",
      items: [
        {
          id: "starter",
          name: "Starter Showcase",
          price: "1 500",
          description:
            "Site vitrine soigné pour une activité ou un métier, prêt pour mobile et contact rapide.",
          features: [
            "Page d’accueil et sections clés",
            "Design responsive",
            "Bouton WhatsApp et coordonnées",
            "Base SEO technique",
          ],
        },
        {
          id: "business",
          name: "Business Pro",
          price: "3 000",
          description:
            "Site d’entreprise complet avec services, réalisations et demande de devis.",
          features: [
            "Pages services et réalisations",
            "Formulaire ou WhatsApp prérempli",
            "Deux langues si besoin",
            "Performance et visibilité",
          ],
        },
        {
          id: "ecommerce",
          name: "E-Commerce & Admin",
          price: "4 500",
          description:
            "Boutique en ligne avec panneau d’administration pour produits et commandes.",
          features: [
            "Catalogue, packs et fiches produits",
            "Admin pour le contenu",
            "Parcours de commande clair",
            "SEO AR/FR selon le projet",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Parlons de votre projet",
      sub: "Le formulaire ouvre WhatsApp avec un message prérempli. Vous pouvez aussi nous joindre directement.",
      name: "Nom",
      namePlaceholder: "Votre nom ou celui de l’entreprise",
      business: "Type d’activité",
      businessPlaceholder: "Choisir une activité",
      package: "Offre",
      packagePlaceholder: "Choisir une offre",
      message: "Message",
      messagePlaceholder:
        "Décrivez brièvement le projet : objectif, pages, et délai si vous en avez un.",
      submit: "Envoyer via WhatsApp",
      required: "Merci d’indiquer votre nom et votre message.",
      direct: "Contact direct",
      phone: "Téléphone",
      whatsapp: "WhatsApp",
      email: "E-mail",
      github: "GitHub",
      location: "Localisation",
      locationValue:
        "Rabat, Maroc — remote pour le Maroc et les clients internationaux",
      greeting: "Bonjour NovaWon, je souhaite discuter d’un projet web.",
      businessTypes: [
        { id: "ecommerce", label: "E-commerce" },
        { id: "crafts", label: "Métier ou artisanat" },
        { id: "services", label: "Services" },
        { id: "startup", label: "Application ou dashboard" },
        { id: "other", label: "Autre" },
      ],
      packages: [
        { id: "starter", label: "Starter Showcase" },
        { id: "business", label: "Business Pro" },
        { id: "ecommerce", label: "E-Commerce & Admin" },
        { id: "custom", label: "Projet sur mesure" },
      ],
    },
    footer: {
      blurb:
        "Studio web basé à Rabat, pour des sites et applications qui inspirent confiance et génèrent des ventes.",
      rights: "Tous droits réservés.",
      remote: "Rabat · Maroc — remote",
    },
    whatsapp: {
      greeting: "Bonjour NovaWon, je souhaite discuter d’un projet web.",
      packageIntro: "Bonjour NovaWon, je souhaite des informations sur l’offre",
      formIntro: "Nouvelle demande depuis le site NovaWon",
    },
  },
  en: {
    metaTitle: "NovaWon — Web Studio & Digital Portfolio | Rabat",
    metaDescription:
      "NovaWon builds professional websites and web apps from Rabat, Morocco: e-commerce, craft showcases, and dashboards in Arabic, French, and English.",
    skip: "Skip to content",
    nav: {
      work: "Work",
      services: "Services",
      packages: "Packages",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      badge: "Available for new projects · Rabat & remote",
      headline:
        "NovaWon — Professional websites and web apps that grow your sales",
      sub: "A Moroccan web studio based in Rabat. We design showcase sites, online stores, and fast dashboards for businesses in Morocco and international clients.",
      primary: "Chat on WhatsApp",
      secondary: "Explore projects",
      metrics: [
        { value: "5", label: "real projects in the portfolio" },
        { value: "3", label: "languages: Arabic, French, English" },
        { value: "DH", label: "transparent pricing in dirhams" },
        { value: "MA", label: "Rabat · Morocco & worldwide" },
      ],
    },
    work: {
      eyebrow: "Portfolio",
      title: "Selected work for stores, crafts, and web apps",
      sub: "Every project is live or available on GitHub, with a clear path to order or get in touch.",
      filters: {
        all: "All",
        ecommerce: "E-Commerce",
        business: "Business & Crafts",
        dashboards: "Dashboards & Apps",
      },
      visit: "Visit project",
      repo: "View repository",
      projects: {
        "nour-beauty": {
          title: "Nour Beauty",
          category: "E-Commerce",
          description:
            "Moroccan K-Beauty and cosmetics store with category packs, an admin dashboard, and AR/FR SEO.",
        },
        "dar-aljibs": {
          title: "Dar Al-Jibs",
          category: "Business & Crafts",
          description:
            "Showcase for a Moroccan gypsum craftsman: suspended ceilings, traditional plasterwork, and instant WhatsApp quotes.",
        },
        proplafond: {
          title: "ProPlafond",
          category: "Business & Crafts",
          description:
            "BA13 and Armstrong ceiling showcase with clear per-m² pricing from 90 to 120 DH and an estimate calculator.",
        },
        venturely: {
          title: "Venturely",
          category: "Dashboards & Apps",
          description:
            "Real-time cryptocurrency market dashboard with live Binance WebSocket streams, candlestick charts, and a watchlist.",
        },
        "fashion-zayyan": {
          title: "Fashion Zayyan",
          category: "E-Commerce",
          description:
            "Full-stack Moroccan fashion storefront for jellabas and kaftans, built with Next.js and Supabase.",
        },
      },
    },
    services: {
      eyebrow: "Services",
      title: "From showcase sites to custom web products",
      sub: "Fast interfaces, admin panels, and order flows designed for the Moroccan market.",
      stackLabel: "Stack",
      items: [
        {
          title: "Showcase websites",
          description:
            "Refined sites for craftsmen, companies, and services, with a clear identity and a strong contact path.",
        },
        {
          title: "E-commerce & admin panels",
          description:
            "Catalogs, packs, carts, and dashboards to manage products and orders in Arabic and French.",
        },
        {
          title: "Custom web apps & dashboards",
          description:
            "Tracking boards, pricing calculators, and interactive tools shaped around your workflow.",
        },
        {
          title: "Technical SEO & performance",
          description:
            "Metadata, sitemaps, load speed, and page structure ready for search engines.",
        },
      ],
    },
    packages: {
      eyebrow: "Packages",
      title: "Transparent pricing in Moroccan dirhams",
      sub: "Pick the package that fits. Final scope is confirmed after a first conversation.",
      from: "From",
      currency: "DH",
      cta: "Request this package",
      featured: "Most requested",
      items: [
        {
          id: "starter",
          name: "Starter Showcase",
          price: "1,500",
          description:
            "A polished showcase site for a business or craft, ready for mobile and fast contact.",
          features: [
            "Homepage and core sections",
            "Responsive design",
            "WhatsApp button and contact details",
            "Technical SEO foundation",
          ],
        },
        {
          id: "business",
          name: "Business Pro",
          price: "3,000",
          description:
            "A complete business site with services, case studies, and a quote request flow.",
          features: [
            "Service and project pages",
            "Contact form or prefilled WhatsApp",
            "Two languages when needed",
            "Performance and visibility",
          ],
        },
        {
          id: "ecommerce",
          name: "E-Commerce & Admin",
          price: "4,500",
          description:
            "An online store with an admin panel for products and orders.",
          features: [
            "Catalog, packs, and product pages",
            "Admin for content management",
            "Clear customer order flow",
            "AR/FR SEO depending on the project",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s start your project",
      sub: "The form opens WhatsApp with a prefilled message. You can also reach the studio directly.",
      name: "Name",
      namePlaceholder: "Your name or company",
      business: "Business type",
      businessPlaceholder: "Select a business type",
      package: "Package",
      packagePlaceholder: "Select a package",
      message: "Message",
      messagePlaceholder:
        "Briefly describe the project: goal, pages, and timeline if you have one.",
      submit: "Send via WhatsApp",
      required: "Please fill in your name and message.",
      direct: "Direct contact",
      phone: "Phone",
      whatsapp: "WhatsApp",
      email: "Email",
      github: "GitHub",
      location: "Location",
      locationValue:
        "Rabat, Morocco — remote for Morocco and international clients",
      greeting: "Hello NovaWon, I'd like to discuss a web project.",
      businessTypes: [
        { id: "ecommerce", label: "E-commerce" },
        { id: "crafts", label: "Craft or trade" },
        { id: "services", label: "Services" },
        { id: "startup", label: "App or dashboard" },
        { id: "other", label: "Other" },
      ],
      packages: [
        { id: "starter", label: "Starter Showcase" },
        { id: "business", label: "Business Pro" },
        { id: "ecommerce", label: "E-Commerce & Admin" },
        { id: "custom", label: "Custom project" },
      ],
    },
    footer: {
      blurb:
        "A Rabat web studio building sites and apps that earn trust and drive sales.",
      rights: "All rights reserved.",
      remote: "Rabat · Morocco — remote",
    },
    whatsapp: {
      greeting: "Hello NovaWon, I'd like to discuss a web project.",
      packageIntro: "Hello NovaWon, I'd like details about the package",
      formIntro: "New inquiry from the NovaWon website",
    },
  },
};
