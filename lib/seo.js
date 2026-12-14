import { SITE } from "./site";

// paths = { es: "/es/...", en: "/en/..." }
export function buildMeta(lang, paths, title, description, image = "/og.jpg") {
  return {
    metadataBase: new URL(SITE.url),
    title,
    description,
    alternates: {
      canonical: paths[lang],
      languages: { "es-US": paths.es, "en-US": paths.en, "x-default": paths.es },
    },
    openGraph: {
      title,
      description,
      url: paths[lang],
      siteName: SITE.name,
      locale: lang === "es" ? "es_US" : "en_US",
      type: "website",
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function businessSchema(lang, areaNames) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: `${SITE.url}/${lang}`,
    telephone: SITE.phoneE164,
    email: SITE.email,
    image: `${SITE.url}/og.jpg`,
    priceRange: "$$",
    openingHours: SITE.hours,
    knowsLanguage: ["es", "en"],
    address: { "@type": "PostalAddress", addressLocality: "Miami", addressRegion: "FL", addressCountry: "US" },
    areaServed: areaNames.map((n) => ({ "@type": "City", name: `${n}, FL` })),
  };
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function breadcrumbSchema(crumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE.url}${path}`,
    })),
  };
}
