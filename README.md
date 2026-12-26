# Costa Floors: сайт для Майами (ES/EN)

Next.js 14 + Tailwind, всё статическое (SSG). Деплой на Vercel.

## Где что править (через GitHub web editor)
- `lib/site.js`: телефон, WhatsApp, email, домен, форма-вебхук
- `lib/content.js`: все тексты ES/EN, FAQ, **цены калькулятора** (`PRICE_RANGES`)
- `lib/services.js`: 3 услуги (тексты, slug, цена «от») и палитра финишей
- `lib/areas.js`: города. Добавили город = появились /es/areas/... и /en/areas/..., sitemap, ссылки
- `public/finishes/`: картинки финишей. Реальные фото работ кладите сюда с простыми английскими именами

## Статьи (блог)
- `lib/posts.js`: 4 статьи ES/EN, /es/blog/... и /en/blog/...
- Аналитика: `NEXT_PUBLIC_GA_ID` (Google Analytics), `NEXT_PUBLIC_GSC_VERIFICATION` (Search Console)

## URL
- `/` → `/es` (испанский по умолчанию), `/en`: английский
- `/es/pisos-de-garaje`, `/es/epoxico-metalico`, `/es/pisos-comerciales` (+ английские аналоги)
- `/es/areas/doral` и т.д.: 12 городов × 2 языка
- hreflang, canonical, schema.org (LocalBusiness, Service, FAQ, Breadcrumbs), sitemap.xml, robots.txt

## Переменные окружения (Vercel → Settings → Environment Variables)
- `NEXT_PUBLIC_SITE_URL`: боевой домен, например `https://www.costafloors.com`
- `NEXT_PUBLIC_FORM_ENDPOINT` (опционально): Formspree/Make/Zapier URL, сюда дублируются заявки
