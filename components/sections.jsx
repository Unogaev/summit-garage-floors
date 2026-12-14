import Image from "next/image";
import Link from "next/link";
import LeadForm, { WaIcon } from "./LeadForm";
import Calculator from "./Calculator";
import { T, PRICE_RANGES } from "../lib/content";
import { SITE, waLink } from "../lib/site";
import { SERVICES, FINISHES } from "../lib/services";
import { AREAS } from "../lib/areas";

const clientServices = (lang) => SERVICES.map((s) => ({ key: s.key, name: s[lang].name }));

export function SectionHead({ eyebrow, title, sub, light = false }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className={`eyebrow ${light ? "text-foam/70" : ""}`}>{eyebrow}</p>}
      <h2 className={`font-display text-4xl font-extrabold tracking-tight sm:text-5xl ${light ? "text-bone" : "text-ink"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg ${light ? "text-bone/70" : "text-ink/65"}`}>{sub}</p>}
    </div>
  );
}

export function Hero({ lang }) {
  const h = T[lang].home;
  return (
    <section className="relative overflow-hidden bg-bone">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-16">
        <div>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.6rem)] font-extrabold leading-[0.95] tracking-tight text-ink">
            {h.h1a} <span className="text-sea">{h.h1b}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/70 sm:text-xl">{h.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink(h.quickWa)} target="_blank" rel="noopener" className="btn-wa px-6 py-3.5 text-base">
              <WaIcon /> {T[lang].cta.whatsapp}
            </a>
            <Link href={`/${lang}#cotizacion`} className="btn-primary px-6 py-3.5 text-base">
              {T[lang].cta.estimate}
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink/70">
            {h.badges.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/20 sm:aspect-[5/5]">
            <Image src="/finishes/flake-midnight.jpg" alt="" fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-bone">
              <div>
                <p className="text-xs uppercase tracking-widest text-bone/60">{lang === "es" ? "Acabado" : "Finish"}</p>
                <p className="font-display text-2xl font-bold">Midnight Flake</p>
              </div>
              <p className="rounded-full bg-bone/15 px-3 py-1 text-xs backdrop-blur">Polyaspartic</p>
            </div>
          </div>
          <div className="absolute -left-4 top-1/3 hidden w-48 overflow-hidden rounded-2xl border-4 border-bone shadow-xl sm:block lg:-left-12">
            <div className="relative aspect-[4/3]">
              <Image src="/finishes/metallic-ocean.jpg" alt="" fill sizes="192px" className="object-cover" />
            </div>
          </div>
          <div className="absolute -right-3 top-8 hidden rounded-2xl bg-white p-4 shadow-xl sm:block lg:-right-6">
            <p className="font-display text-3xl font-extrabold text-ink">1 {lang === "es" ? "día" : "day"}</p>
            <p className="text-xs text-ink/60">{lang === "es" ? "de instalación" : "install"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Why({ lang }) {
  const w = T[lang].why;
  return (
    <section className="bg-sea py-20 text-bone sm:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead title={w.title} light />
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {w.items.map(([title, text], i) => (
            <div key={title} className="bg-sea p-7">
              <p className="font-display text-sm font-bold text-coral">0{i + 1}</p>
              <h3 className="mt-3 font-display text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-bone/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid({ lang, exclude }) {
  const t = T[lang];
  const list = SERVICES.filter((s) => s.key !== exclude);
  return (
    <section id="servicios" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead title={t.services.title} sub={t.services.sub} />
        <div className={`mt-12 grid gap-6 ${list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {list.map((s) => (
            <Link key={s.key} href={`/${lang}/${s.slug[lang]}`} className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={s.image} alt={s[lang].name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-coral">{s.price[lang]}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">{s[lang].name}</h3>
                <p className="mt-2 text-ink/65">{s[lang].short}</p>
                <p className="mt-4 text-sm font-semibold text-sea">{t.cta.more} →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Finishes({ lang, only }) {
  const t = T[lang];
  const list = only ? FINISHES.filter((f) => only.includes(f.key)) : FINISHES;
  return (
    <section id="acabados" className="scroll-mt-20 bg-sand py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead title={t.finishes.title} sub={t.finishes.sub} />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {list.map((f) => (
            <figure key={f.key} className="group">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image src={f.image} alt={`${f.name} – ${f.type[lang]}`} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between">
                <span className="font-display text-lg font-bold text-ink">{f.name}</span>
                <span className="text-xs uppercase tracking-wider text-ink/50">{f.type[lang]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process({ lang }) {
  const p = T[lang].process;
  return (
    <section id="proceso" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead title={p.title} />
        <ol className="mt-12 grid gap-6 md:grid-cols-5">
          {p.steps.map(([title, text], i) => (
            <li key={title} className="relative border-t-2 border-ink pt-5">
              <span className="font-display text-5xl font-extrabold text-ink/10">{i + 1}</span>
              <h3 className="mt-1 font-display text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-ink/65">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Pricing({ lang }) {
  const p = T[lang].pricing;
  return (
    <section id="precios" className="scroll-mt-20 bg-foam py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHead title={p.title} sub={p.sub} />
          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {SERVICES.map((s) => (
              <li key={s.key} className="flex items-center justify-between py-4">
                <Link href={`/${lang}/${s.slug[lang]}`} className="font-display text-xl font-bold text-ink hover:text-sea">
                  {s[lang].name}
                </Link>
                <span className="text-ink/70">{s.price[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
        <Calculator p={p} services={clientServices(lang)} ranges={PRICE_RANGES} whatsapp={SITE.whatsapp} lang={lang} />
      </div>
    </section>
  );
}

export function AreasList({ lang, current }) {
  const a = T[lang].areas;
  const list = AREAS.filter((x) => x.slug !== current);
  return (
    <section id="zonas" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead title={current ? a.nearby : a.title} sub={current ? null : a.sub} />
        <div className="mt-10 flex flex-wrap gap-3">
          {list.map((x) => (
            <Link key={x.slug} href={`/${lang}/areas/${x.slug}`} className="rounded-full border border-ink/15 bg-white px-5 py-2.5 font-medium text-ink transition hover:border-sea hover:text-sea">
              {x.name}
              <span className="ml-2 text-xs text-ink/40">{x.county}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ lang, items }) {
  const f = T[lang].faq;
  return (
    <section id="faq" className="scroll-mt-20 bg-sand py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHead title={f.title} />
        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {(items || f.items).map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-ink">
                {q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-ink/70">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Estimate({ lang, defaultCity, defaultService }) {
  const f = T[lang].form;
  return (
    <section id="cotizacion" className="scroll-mt-20 bg-ink py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHead title={f.title} sub={f.sub} light />
          <div className="mt-8 space-y-3">
            <a href={`tel:${SITE.phoneE164}`} className="block font-display text-3xl font-extrabold text-bone hover:text-coral">
              {SITE.phoneDisplay}
            </a>
            <a href={waLink(T[lang].home.quickWa)} target="_blank" rel="noopener" className="btn-wa">
              <WaIcon /> WhatsApp
            </a>
          </div>
        </div>
        <div className="rounded-3xl bg-bone p-6 sm:p-8">
          <LeadForm
            f={f}
            lang={lang}
            cities={AREAS.map((a) => a.name)}
            services={clientServices(lang)}
            defaultCity={defaultCity}
            defaultService={defaultService}
            whatsapp={SITE.whatsapp}
            endpoint={SITE.formEndpoint}
          />
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="breadcrumb" className="text-sm text-ink/50">
      {items.map(([label, href], i) => (
        <span key={label}>
          {i > 0 && <span className="mx-2">/</span>}
          {href ? (
            <Link href={href} className="hover:text-sea">
              {label}
            </Link>
          ) : (
            <span className="text-ink/80">{label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
