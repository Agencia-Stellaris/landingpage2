# Stellaris — Landing 360°

Landing de campaña de Stellaris migrada de un único HTML a **React + TypeScript + Vite**, modular, responsive, reusable y optimizada para SEO. Reemplaza al sitio anterior en Vercel.

## Scripts

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173)
npm run build    # typecheck + build de producción (dist/)
npm run preview  # previsualizar el build
npm run typecheck
npx vercel       # desplegar preview en Vercel (requiere login)
npx vercel --prod
```

## Arquitectura

```
src/
├─ pages/             # LandingPage (/), ServicePage (/servicios/:slug, lazy),
│                     # PrivacyPolicyPage (/politica-de-privacidad, lazy)
├─ components/        # UI por dominio, cada uno con su CSS Module en styles/
│  ├─ services/       # template genérico de servicio (Hero, Intro, Includes, Faq, Cta)
│  ├─ ui/             # primitivos reusables (Button, Kicker, Reveal, Brand, SectionHead)
│  ├─ background/     # Starfield (canvas) + Auras
│  ├─ layout/         # Header, Footer
│  ├─ hero/           # Hero + Radar
│  ├─ sections/       # System360, WhyUs, Process
│  ├─ lead/           # LeadSection, LeadForm, Fields, SuccessMessage
│  ├─ routing/        # ScrollToTop
│  ├─ icons/          # SVG tipados y reusables
│  ├─ CookieBanner.tsx
│  └─ ScrollProgress.tsx
├─ hooks/             # useScrollProgress, useReveal, useStarfield, useVisitorTracking,
│                     # useLeadForm, usePrefersReducedMotion, useCookieConsent, useDocumentMeta
├─ lib/               # tracking, leadService, validation, consent, metaPixel (lógica pura)
├─ data/              # contenido (content.ts) y países (countries.ts)
├─ config/            # site.ts (URLs, endpoint, rutas)
├─ assets/            # isologo local (bundled por Vite)
├─ styles/            # tokens.css, global.css y *.module.css por componente
└─ types/             # tipos compartidos
public/               # robots.txt, sitemap.xml, llms.txt, favicons, og-default.png, manifest
vercel.json           # rewrites SPA (para /politica-de-privacidad) + cache headers
```

## SEO

- **Metadatos estáticos en `index.html`** (title, description, canonical, Open Graph,
  Twitter Cards, JSON-LD): visibles para rastreadores que NO ejecutan JS
  (previews de WhatsApp/Facebook/Slack). La ruta de política los sobreescribe en
  runtime con `useDocumentMeta` y los restaura al volver.
- **JSON-LD `@graph`**: `Organization`, `WebSite`, `ProfessionalService` y `FAQPage`;
  la política añade `WebPage` + `BreadcrumbList`.
- **`robots.txt`** (incluye crawlers de IA), **`sitemap.xml`** (home + política),
  **`llms.txt`**, web manifest.
- **Assets locales**: favicon, og-image y logo empaquetados — cero dependencia de
  las URLs hasheadas del sitio anterior (que desaparecen al reemplazarlo).
- **Core Web Vitals**: fuentes autohospedadas vía @fontsource (sin CDN de terceros),
  política de privacidad con code-splitting (lazy), React en chunk propio,
  animaciones que respetan `prefers-reduced-motion`, tracking fuera del render.
- **HTML semántico** y jerarquía correcta (1 `h1`, `h2` por sección, `h3` en tarjetas),
  accesibilidad (labels, aria-invalid/describedby, aria-live, foco visible).

## Privacidad / cookies

El **Meta Pixel NO se carga por defecto**: un banner de cookies (aceptar/rechazar,
persistido en `localStorage`) controla su inyección (`src/lib/metaPixel.ts`),
en línea con la política de tratamiento de datos (`/politica-de-privacidad`,
Ley 1581 de 2012). El tracking propio de visita/lead va al endpoint de
Google Apps Script configurado en `src/config/site.ts` (vacío = modo demo).

> El HTML original de la campaña quedó en `legacy/index.original.html`.
> El sitio anterior (multi-página) vive en `../LandingPage`.
