import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "../../../../components/Shell";
import { WaIcon } from "../../../../components/LeadForm";
import { Why, Finishes, Process, Pricing, AreasList, Faq, Estimate, Breadcrumbs, JsonLd } from "../../../../components/sections";
import { AREAS, areaBySlug } from "../../../../lib/areas";
import { SERVICES } from "../../../../lib/services";
import { T } from "../../../../lib/content";
import { LANGS, SITE, waLink } from "../../../../lib/site";
import { buildMeta, breadcrumbSchema } from "../../../../lib/seo";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => AREAS.map((a) => ({ lang, city: a.slug })));
}
export const dynamicParams = false;

export function generateMetadata({ params }) {
  const a = areaBySlug(params.city);
  if (!a) return {};
  const t = T[params.lang].areas;
  return buildMeta(params.lang, { es: `/es/areas/${a.slug}`, en: `/en/areas/${a.slug}` }, t.pageTitle(a.name), t.pageDesc(a.name));
}

export default function CityPage({ params }) {
  const { lang } = params;
  const a = areaBySlug(params.city);
  if (!a) notFound();
  const t = T[lang];
  const home = lang === "es" ? "Inicio" : "Home";
  const path = `/${lang}/areas/${a.slug}`;
  const ordered = [...SERVICES].sort((x, y) => (x.key === a.focus ? -1 : y.key === a.focus ? 1 : 0));
  const local = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.areas.h1(a.name),
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: { "@type": "City", name: `${a.name}, FL` },
    url: `${SITE.url}${path}`,
  };
  const waText = lang === "es" ? `Hola, estoy en ${a.name} y quiero una cotización para un piso epóxico.` : `Hi, I'm in ${a.name} and would like an estimate for an epoxy floor.`;
  return (
    <Shell lang={lang} altHref={`/${lang === "es" ? "en" : "es"}/areas/${a.slug}`}>
      <JsonLd data={local} />
      <JsonLd data={breadcrumbSchema([[home, `/${lang}`], [t.nav.areas, `/${lang}/areas`], [a.name, path]])} />
      <section className="relative overflow-hidden bg-sea text-bone">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-8">
          <div className="[&_a]:text-bone/60 [&_span]:text-bone/60">
            <Breadcrumbs items={[[home, `/${lang}`], [t.nav.areas, `/${lang}/areas`], [a.name]]} />
          </div>
          <p className="eyebrow mt-10 text-foam/70">
            {a.name}, FL · {a.county}
          </p>
          <h1 className="max-w-4xl font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-extrabold leading-[0.98] tracking-tight">{t.areas.h1(a.name)}</h1>
          <p className="mt-6 max-w-2xl text-lg text-bone/80 sm:text-xl">{a[lang]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink(waText)} target="_blank" rel="noopener" className="btn-wa px-6 py-3.5 text-base">
              <WaIcon /> WhatsApp
            </a>
            <a href={`tel:${SITE.phoneE164}`} className="inline-flex items-center rounded-full border border-bone/30 px-6 py-3.5 font-semibold text-bone hover:bg-bone/10">
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="font-display text-4xl font-extrabold tracking-tight">{t.areas.servicesIn(a.name)}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ordered.map((s) => (
              <Link key={s.key} href={`/${lang}/${s.slug[lang]}`} className="group rounded-3xl bg-white p-7 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-coral">{s.price[lang]}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {s[lang].name} {lang === "es" ? "en" : "in"} {a.name}
                </h3>
                <p className="mt-2 text-ink/65">{s[lang].short}</p>
                <p className="mt-4 text-sm font-semibold text-sea">{t.cta.more} →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Why lang={lang} />
      <Finishes lang={lang} />
      <Process lang={lang} />
      <Pricing lang={lang} />
      <Faq lang={lang} />
      <AreasList lang={lang} current={a.slug} />
      <Estimate lang={lang} defaultCity={a.name} defaultService={a.focus} />
    </Shell>
  );
}
