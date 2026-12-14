"use client";
import { useState } from "react";
import { WaIcon } from "./LeadForm";

export default function Calculator({ p, services, ranges, whatsapp, lang }) {
  const [sqft, setSqft] = useState(450);
  const [svc, setSvc] = useState(services[0].key);
  const [lo, hi] = ranges[svc];
  const fmt = (n) => "$" + (Math.round(n / 50) * 50).toLocaleString("en-US");
  const range = `${fmt(sqft * lo)} – ${fmt(sqft * hi)}`;
  const name = services.find((s) => s.key === svc).name;
  const msg =
    lang === "es"
      ? `Hola, usé la calculadora: ${name}, ${sqft} pie², aprox. ${range}. ¿Me pueden dar una cotización?`
      : `Hi, I used the calculator: ${name}, ${sqft} sq ft, approx. ${range}. Can I get an estimate?`;

  return (
    <div className="rounded-3xl bg-ink p-6 text-bone sm:p-8">
      <h3 className="font-display text-2xl font-bold">{p.calcTitle}</h3>
      <div className="mt-6 grid grid-cols-3 gap-2" role="radiogroup" aria-label={p.system}>
        {services.map((s) => (
          <button
            key={s.key}
            type="button"
            role="radio"
            aria-checked={svc === s.key}
            onClick={() => setSvc(s.key)}
            className={`rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:text-sm ${
              svc === s.key ? "bg-bone text-ink" : "bg-white/10 text-bone/80 hover:bg-white/15"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <label className="mt-7 block text-sm text-bone/70">
        {p.sqft}: <span className="font-display text-xl font-bold text-bone">{sqft}</span>
        <input
          type="range"
          min={150}
          max={3000}
          step={25}
          value={sqft}
          onChange={(e) => setSqft(Number(e.target.value))}
          className="mt-3 w-full accent-coral"
        />
      </label>
      <div className="mt-2 flex flex-wrap gap-2 text-xs text-bone/60">
        {p.cars.map((c, i) => (
          <button key={c} type="button" onClick={() => setSqft([250, 450, 650][i])} className="rounded-full border border-white/15 px-3 py-1 hover:border-white/40">
            {c}
          </button>
        ))}
      </div>
      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="text-sm text-bone/60">{p.estimate}</p>
        <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{range}</p>
        <p className="mt-1 text-xs text-bone/50">{p.note}</p>
      </div>
      <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener" className="btn-wa mt-6 w-full justify-center">
        <WaIcon /> {p.send}
      </a>
    </div>
  );
}
