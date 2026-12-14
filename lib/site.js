// Main business settings. Edit here and the whole site updates.
export const SITE = {
  name: "Costa Floors",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.costafloors.com",
  phoneDisplay: "(786) 708-5686",
  phoneE164: "+17867085686",
  whatsapp: "17867085686", // digits only, used for wa.me links
  email: "hola@costafloors.com",
  region: "Miami-Dade & Broward, FL",
  // Optional: a form endpoint (Formspree, Tally webhook, Zapier, Make...).
  // If set, every estimate request is also POSTed here as JSON.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  hours: "Mo-Sa 08:00-19:00",
};

export const LANGS = ["es", "en"];
export const DEFAULT_LANG = "es";

export function waLink(text) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
