import "../globals.css";
import { notFound } from "next/navigation";
import { LANGS } from "../../lib/site";
import { T } from "../../lib/content";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}
export const dynamicParams = false;

const GA = process.env.NEXT_PUBLIC_GA_ID;
export const metadata = process.env.NEXT_PUBLIC_GSC_VERIFICATION
  ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
  : {};

export const viewport = { themeColor: "#FAF7F1" };

export default function RootLayout({ children, params }) {
  if (!LANGS.includes(params.lang)) notFound();
  return (
    <html lang={T[params.lang].htmlLang}>
      <body>
        {children}
        {GA && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');`,
              }}
            />
          </>
        )}
      </body>
    </html>
  );
}
