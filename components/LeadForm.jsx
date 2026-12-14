"use client";
import { useState } from "react";

// Lead form: opens WhatsApp with a ready message (fastest reply channel),
// and if NEXT_PUBLIC_FORM_ENDPOINT is set, also POSTs the lead there as a backup copy.
export default function LeadForm({ f, lang, cities, services, defaultCity = "", defaultService = "", whatsapp, endpoint }) {
  const [sent, setSent] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget).entries());
    const svc = services.find((s) => s.key === d.service);
    const lines = [
      f.waIntro,
      `• ${f.name}: ${d.name}`,
      `• ${f.phone}: ${d.phone}`,
      `• ${f.city}: ${d.city}`,
      `• ${f.service}: ${svc ? svc.name : d.service}`,
      d.size ? `• ${f.size}: ${d.size}` : null,
      d.message ? `• ${d.message}` : null,
    ].filter(Boolean);
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
    setSent(true);
    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...d, lang, source: window.location.pathname }),
        });
      } catch (_) {}
    }
    if (typeof window.gtag === "function") window.gtag("event", "generate_lead", { method: "whatsapp_form" });
  }

  const field = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink outline-none transition focus:border-sea focus:ring-2 focus:ring-sea/20";
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-medium">
        {f.name}
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        {f.phone}
        <input name="phone" required type="tel" autoComplete="tel" inputMode="tel" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        {f.city}
        <select name="city" defaultValue={defaultCity} required className={field}>
          <option value="" disabled>
            —
          </option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
          <option value={f.cityOther}>{f.cityOther}</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        {f.service}
        <select name="service" defaultValue={defaultService || services[0].key} className={field}>
          {services.map((s) => (
            <option key={s.key} value={s.key}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
        {f.size}
        <input name="size" inputMode="numeric" placeholder="450" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
        {f.message}
        <textarea name="message" rows={3} className={field} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-wa w-full justify-center py-4 text-base">
          <WaIcon /> {f.submit}
        </button>
        <p className="mt-3 text-xs text-ink/55">{sent ? f.sent : f.privacy}</p>
      </div>
    </form>
  );
}

export function WaIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}
