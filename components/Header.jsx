"use client";
import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function Header({ lang, altHref, nav, cta, switchLabel, phone, phoneDisplay }) {
  const [open, setOpen] = useState(false);
  const base = `/${lang}`;
  const links = [
    [nav.services, `${base}#servicios`],
    [nav.finishes, `${base}#acabados`],
    [nav.prices, `${base}#precios`],
    [nav.areas, `${base}#zonas`],
    [nav.blog, `${base}/blog`],
    [nav.faq, `${base}#faq`],
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-bone/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Link href={base} aria-label="Costa Floors" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink/80 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-sea">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={altHref}
            hrefLang={lang === "es" ? "en" : "es"}
            className="rounded-full border border-ink/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink/70 hover:border-ink/40"
          >
            {switchLabel}
          </Link>
          <a href={`tel:${phone}`} className="hidden text-sm font-semibold text-ink md:block">
            {phoneDisplay}
          </a>
          <Link href={`${base}#cotizacion`} className="btn-primary hidden sm:inline-flex">
            {cta.estimate}
          </Link>
          <button
            className="ml-1 grid h-10 w-10 place-items-center rounded-full border border-ink/15 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className="block h-0.5 w-4 bg-ink shadow-[0_5px_0_#0D1A1E,0_-5px_0_#0D1A1E]" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-ink/10 bg-bone px-5 py-4 lg:hidden">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium">
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
