import Shell from "../../../components/Shell";
import { Estimate, Breadcrumbs } from "../../../components/sections";
import { PostCards } from "./[slug]/page";
import { POSTS } from "../../../lib/posts";
import { T } from "../../../lib/content";
import { buildMeta } from "../../../lib/seo";

export function generateMetadata({ params }) {
  const b = T[params.lang].blog;
  return buildMeta(params.lang, { es: "/es/blog", en: "/en/blog" }, b.indexTitle, b.indexDesc);
}

export default function BlogIndex({ params }) {
  const { lang } = params;
  const t = T[lang];
  return (
    <Shell lang={lang} altHref={lang === "es" ? "/en/blog" : "/es/blog"}>
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-8">
        <Breadcrumbs items={[[lang === "es" ? "Inicio" : "Home", `/${lang}`], [t.nav.blog]]} />
        <h1 className="mt-8 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">{t.blog.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/65">{t.blog.sub}</p>
        <PostCards lang={lang} posts={POSTS} />
      </section>
      <Estimate lang={lang} />
    </Shell>
  );
}
