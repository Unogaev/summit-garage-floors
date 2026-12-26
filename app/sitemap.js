import { SITE } from "../lib/site";
import { SERVICES } from "../lib/services";
import { AREAS } from "../lib/areas";
import { POSTS } from "../lib/posts";

export default function sitemap() {
  const pairs = [
    ["/es", "/en", 1],
    ["/es/areas", "/en/areas", 0.6],
    ...SERVICES.map((s) => [`/es/${s.slug.es}`, `/en/${s.slug.en}`, 0.9]),
    ["/es/blog", "/en/blog", 0.6],
    ...POSTS.map((p) => [`/es/blog/${p.slug.es}`, `/en/blog/${p.slug.en}`, 0.7]),
    ...AREAS.map((a) => [`/es/areas/${a.slug}`, `/en/areas/${a.slug}`, 0.8]),
  ];
  const now = new Date();
  return pairs.flatMap(([es, en, priority]) =>
    [es, en].map((p) => ({
      url: `${SITE.url}${p}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority,
      alternates: { languages: { "es-US": `${SITE.url}${es}`, "en-US": `${SITE.url}${en}` } },
    }))
  );
}
