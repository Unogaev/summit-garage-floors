import Shell from "../../components/Shell";
import { Hero, Why, ServicesGrid, Finishes, Process, Pricing, AreasList, Faq, Estimate, JsonLd } from "../../components/sections";
import { T } from "../../lib/content";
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
      <Faq lang={lang} />
      <Estimate lang={lang} />
    </Shell>
  );
}
