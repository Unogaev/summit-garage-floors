import Image from "next/image";
import { notFound } from "next/navigation";
import Shell from "../../../components/Shell";
import { WaIcon } from "../../../components/LeadForm";
import { Why, ServicesGrid, Finishes, Process, AreasList, Faq, Estimate, Breadcrumbs, JsonLd } from "../../../components/sections";
import { SERVICES, serviceBySlug } from "../../../lib/services";
import { T } from "../../../lib/content";
import { LANGS, SITE, waLink } from "../../../lib/site";
import { buildMeta, breadcrumbSchema } from "../../../lib/seo";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => SERVICES.map((s) => ({ lang, service: s.slug[lang] })));
}
export const dynamicParams = false;

const FINISH_SET = {
  garage: ["midnight", "sand", "coastal", "granite"],
  metallic: ["ocean", "pearl", "copper", "midnight"],
  commercial: ["industrial", "granite", "coastal", "midnight"],
};

export function generateMetadata({ params }) {
  const s = serviceBySlug(params.lang, params.service);
  if (!s) return {};
  return buildMeta(params.lang, { es: `/es/${s.slug.es}`, en: `/en/${s.slug.en}` }, s[params.lang].title, s[params.lang].description);
}

export default function ServicePage({ params }) {
  const { lang } = params;
  const s = serviceBySlug(lang, params.service);
  if (!s) notFound();
  const c = s[lang];
  const t = T[lang];
  const home = lang === "es" ? "Inicio" : "Home";
  const path = `/${lang}/${s.slug[lang]}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.name,
    description: c.description,
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: "Miami-Dade and Broward, FL",
    url: `${SITE.url}${path}`,
  };
  return (
    <Shell lang={lang} altHref={`/${lang === "es" ? "en" : "es"}/${s.slug[lang === "es" ? "en" : "es"]}`}>
      <JsonLd data={service} />
      <JsonLd data={breadcrumbSchema([[home, `/${lang}`], [c.name, path]])} />
      <section className="bg-bone">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-8 lg:grid-cols-2 lg:pb-24">
          <div>
            <Breadcrumbs items={[[home, `/${lang}`], [c.name]]} />
            <p className="eyebrow mt-8">{s.price[lang]}</p>
            <h1 className="font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[1] tracking-tight">{c.h1}</h1>
            <p className="mt-6 text-lg text-ink/70">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink(`${t.home.quickWa} (${c.name})`)} target="_blank" rel="noopener" className="btn-wa px-6 py-3.5 text-base">
                <WaIcon /> WhatsApp
              </a>
              <a href="#cotizacion" className="btn-primary px-6 py-3.5 text-base">
                {t.cta.estimate}
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/20">
            <Image src={s.image} alt={c.name} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.benefits.map(([title, text]) => (
            <div key={title} className="rounded-3xl bg-white p-7 ring-1 ring-ink/5">
              <span className="block h-2 w-10 rounded-full bg-coral" />
              <h2 className="mt-5 font-display text-xl font-bold">{title}</h2>
              <p className="mt-2 text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <Finishes lang={lang} only={FINISH_SET[s.key]} />
      <Process lang={lang} />
      {s.key === "garage" && <Why lang={lang} />}
      <ServicesGrid lang={lang} exclude={s.key} />
      <AreasList lang={lang} />
      <Faq lang={lang} />
      <Estimate lang={lang} defaultService={s.key} />
    </Shell>
  );
}
