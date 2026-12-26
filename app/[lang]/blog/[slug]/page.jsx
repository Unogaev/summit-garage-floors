import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "../../../../components/Shell";
import { WaIcon } from "../../../../components/LeadForm";
import { Estimate, Breadcrumbs, JsonLd } from "../../../../components/sections";
import { POSTS, postBySlug } from "../../../../lib/posts";
import { SERVICES } from "../../../../lib/services";
import { T } from "../../../../lib/content";
import { LANGS, SITE, waLink } from "../../../../lib/site";
import { buildMeta, breadcrumbSchema } from "../../../../lib/seo";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => POSTS.map((p) => ({ lang, slug: p.slug[lang] })));
}
export const dynamicParams = false;

export function generateMetadata({ params }) {
  const p = postBySlug(params.lang, params.slug);
  if (!p) return {};
  const m = buildMeta(params.lang, { es: `/es/blog/${p.slug.es}`, en: `/en/blog/${p.slug.en}` }, `${p[params.lang].title} | Costa Floors`, p[params.lang].description);
  m.openGraph.type = "article";
  return m;
}

export default function PostPage({ params }) {
  const { lang } = params;
  const p = postBySlug(lang, params.slug);
  if (!p) notFound();
  const c = p[lang];
  const t = T[lang];
  const home = lang === "es" ? "Inicio" : "Home";
  const path = `/${lang}/blog/${p.slug[lang]}`;
  const svc = SERVICES.find((s) => s.key === p.service);
  const others = POSTS.filter((x) => x.key !== p.key);
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.description,
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: lang === "es" ? "es-US" : "en-US",
    image: `${SITE.url}${p.image}`,
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@id": `${SITE.url}/#business` },
    mainEntityOfPage: `${SITE.url}${path}`,
  };
  return (
    <Shell lang={lang} altHref={`/${lang === "es" ? "en" : "es"}/blog/${p.slug[lang === "es" ? "en" : "es"]}`}>
      <JsonLd data={article} />
      <JsonLd data={breadcrumbSchema([[home, `/${lang}`], [t.nav.blog, `/${lang}/blog`], [c.title, path]])} />
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-8">
        <Breadcrumbs items={[[home, `/${lang}`], [t.nav.blog, `/${lang}/blog`], [c.title]]} />
        <h1 className="mt-8 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[1.02] tracking-tight">{c.title}</h1>
        <p className="mt-5 text-xl text-ink/65">{c.description}</p>
        <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-3xl">
          <Image src={p.image} alt="" fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" />
        </div>
        <div className="mt-12 space-y-10">
          {c.sections.map(([h, paras, list]) => (
            <section key={h}>
              <h2 className="font-display text-3xl font-bold tracking-tight">{h}</h2>
              {paras.map((x) => (
                <p key={x} className="mt-4 text-lg leading-relaxed text-ink/80">{x}</p>
              ))}
              {list && (
                <ul className="mt-4 space-y-2.5">
                  {list.map((x) => (
                    <li key={x} className="flex gap-3 text-lg text-ink/80">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                      {x}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <div className="mt-14 rounded-3xl bg-sea p-8 text-bone">
          <p className="font-display text-2xl font-bold">{t.blog.ctaTitle}</p>
          <p className="mt-2 text-bone/75">{t.blog.ctaText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={waLink(t.home.quickWa)} target="_blank" rel="noopener" className="btn-wa"><WaIcon /> WhatsApp</a>
            <Link href={`/${lang}/${svc.slug[lang]}`} className="inline-flex items-center rounded-full border border-bone/30 px-5 py-3 font-semibold hover:bg-bone/10">{svc[lang].name} →</Link>
          </div>
        </div>
      </article>
      <section className="bg-sand py-16">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="font-display text-3xl font-extrabold">{t.blog.more}</h2>
          <PostCards lang={lang} posts={others} />
        </div>
      </section>
      <Estimate lang={lang} defaultService={p.service} />
    </Shell>
  );
}

export function PostCards({ lang, posts }) {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {posts.map((x) => (
        <Link key={x.key} href={`/${lang}/blog/${x.slug[lang]}`} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image src={x.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
          </div>
          <div className="p-6">
            <h3 className="font-display text-xl font-bold leading-snug">{x[lang].title}</h3>
            <p className="mt-2 text-sm text-ink/60">{x[lang].excerpt}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
