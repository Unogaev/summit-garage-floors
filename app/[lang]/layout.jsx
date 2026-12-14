import "../globals.css";
import { notFound } from "next/navigation";
import { LANGS } from "../../lib/site";
import { T } from "../../lib/content";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export const viewport = { themeColor: "#FAF7F1" };

export default function RootLayout({ children, params }) {
  if (!LANGS.includes(params.lang)) notFound();
  return (
    <html lang={T[params.lang].htmlLang}>
      <body>{children}</body>
    </html>
  );
}
