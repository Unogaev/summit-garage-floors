import Shell from "../../components/Shell";
import { Hero, Why, ServicesGrid, Finishes, Process, Pricing, AreasList, Faq, Estimate, JsonLd } from "../../components/sections";
import { T } from "../../lib/content";
import { POSTS } from "../../lib/posts";
import { PostCards } from "./blog/[slug]/page";
import Link from "next/link";
import { AREAS } from "../../lib/areas";
import { buildMeta, businessSchema, faqSchema } from "../../lib/seo";

export function generateMetadata({ params }) {
  const t = T[params.lang].home;
  return buildMeta(params.lang, { es: "/es", en: "/en" }, t.title, t.description);
}

export default function Home({ params }) {
  const { lang } = params;
  return (
    <Shell lang={lang} altHref={lang === "es" ? "/en" : "/es"}>
      <JsonLd data={businessSchema(lang, AREAS.map((a) => a.name))} />
      <JsonLd data={faqSchema(T[lang].faq.items)} />
      <Hero lang={lang} />
      <Why lang={lang} />
      <ServicesGrid lang={lang} />
      <Finishes lang={lang} />
      <Process lang={lang} />
      <Pricing lang={lang} />
      <AreasList lang={lang} />
      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{T[lang].blog.homeTitle}</h2>
            <Link href={`/${lang}/blog`} className="hidden text-sm font-semibold text-sea sm:block">{T[lang].nav.blog} →</Link>
          </div>
          <PostCards lang={lang} posts={POSTS.slice(0, 3)} />
        </div>
      </section>
      <Faq lang={lang} />
      <Estimate lang={lang} />
    </Shell>
  );
}
