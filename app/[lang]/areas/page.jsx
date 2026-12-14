import Link from "next/link";
import Shell from "../../../components/Shell";
import { Estimate, Breadcrumbs } from "../../../components/sections";
import { AREAS } from "../../../lib/areas";
import { T } from "../../../lib/content";
import { buildMeta } from "../../../lib/seo";

export function generateMetadata({ params }) {
  const t = T[params.lang].areas;
  return buildMeta(params.lang, { es: "/es/areas", en: "/en/areas" }, t.indexTitle, t.indexDesc);
}

export default function AreasIndex({ params }) {
  const { lang } = params;
  const t = T[lang];
  return (
    <Shell lang={lang} altHref={lang === "es" ? "/en/areas" : "/es/areas"}>
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-8">
        <Breadcrumbs items={[[lang === "es" ? "Inicio" : "Home", `/${lang}`], [t.nav.areas]]} />
        <h1 className="mt-8 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">{t.areas.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/65">{t.areas.sub}</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((a) => (
            <Link key={a.slug} href={`/${lang}/areas/${a.slug}`} className="rounded-3xl bg-white p-7 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
              <p className="text-xs uppercase tracking-widest text-ink/40">{a.county}</p>
              <h2 className="mt-1 font-display text-2xl font-bold">{a.name}</h2>
              <p className="mt-2 text-sm text-ink/65">{a[lang]}</p>
            </Link>
          ))}
        </div>
      </section>
      <Estimate lang={lang} />
    </Shell>
  );
}
