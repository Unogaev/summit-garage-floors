import Link from "next/link";
import Header from "./Header";
import Logo from "./Logo";
import { WaIcon } from "./LeadForm";
import { T } from "../lib/content";
import { SITE, waLink } from "../lib/site";
import { SERVICES } from "../lib/services";
import { AREAS } from "../lib/areas";

export default function Shell({ lang, altHref, children }) {
  const t = T[lang];
  return (
    <>
      <Header
        lang={lang}
        altHref={altHref}
        nav={t.nav}
        cta={t.cta}
        switchLabel={t.switchLabel}
        phone={SITE.phoneE164}
        phoneDisplay={SITE.phoneDisplay}
      />
      <main>{children}</main>
      <Footer lang={lang} />
      {/* Sticky contact bar on mobile: the main lead driver */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink/10 bg-bone/95 p-2.5 backdrop-blur md:hidden">
        <a href={`tel:${SITE.phoneE164}`} className="btn-ghost justify-center">
          {t.cta.call}
        </a>
        <a href={waLink(t.home.quickWa)} target="_blank" rel="noopener" className="btn-wa justify-center">
          <WaIcon /> {t.cta.whatsapp}
        </a>
      </div>
      {/* Floating WhatsApp on desktop */}
      <a
        href={waLink(t.home.quickWa)}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition hover:scale-105 md:grid"
      >
        <WaIcon className="h-7 w-7" />
      </a>
    </>
  );
}

function Footer({ lang }) {
  const t = T[lang];
  return (
    <footer className="bg-ink pb-24 pt-16 text-bone/70 md:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm">{t.footer.tagline}</p>
          <a href={`tel:${SITE.phoneE164}`} className="mt-4 block font-display text-xl font-bold text-bone">
            {SITE.phoneDisplay}
          </a>
          <a href={`mailto:${SITE.email}`} className="text-sm hover:text-bone">
            {SITE.email}
          </a>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone/40">{t.nav.services}</p>
          {SERVICES.map((s) => (
            <Link key={s.key} href={`/${lang}/${s.slug[lang]}`} className="block py-1 text-sm hover:text-bone">
              {s[lang].name}
            </Link>
          ))}
        </div>
        <div className="md:col-span-2">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-bone/40">{t.nav.areas}</p>
          <div className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
            {AREAS.map((a) => (
              <Link key={a.slug} href={`/${lang}/areas/${a.slug}`} className="block py-1 text-sm hover:text-bone">
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-xs text-bone/40">
        © {new Date().getFullYear()} {SITE.name}. {t.footer.rights} · {SITE.region}
      </div>
    </footer>
  );
}
