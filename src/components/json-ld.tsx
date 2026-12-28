import { site } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        email: site.email,
        telephone: site.phoneTel,
        sameAs: [site.github],
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressRegion: site.location.region,
          addressCountry: site.location.countryCode,
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#studio`,
        name: site.name,
        url: site.url,
        image: `${site.url}/opengraph-image`,
        email: site.email,
        telephone: site.phoneTel,
        priceRange: "1500-4500 MAD",
        areaServed: ["MA", "Worldwide"],
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressCountry: site.location.countryCode,
        },
        parentOrganization: { "@id": `${site.url}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
