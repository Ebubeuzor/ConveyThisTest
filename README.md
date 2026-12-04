# Versalo: Shopify Store Translation Landing Page

One-page marketing site for **Versalo**, built with static **Astro**, locale JSON files, and strict **TypeScript** for zero framework runtime overhead and high Mobile PageSpeed scores.

## Structure

```text
src/
├── types/landingType.ts     # Shared TypeScript interfaces
├── locales/                 # Translation & copy files (en, es, fr, de, ja, pt)
├── layouts/Layout.astro     # Head SEO, Open Graph, JSON-LD, base styles
├── components/
│   ├── LandingPage.astro    # Shared page layout + header globe language switcher
│   ├── Hero.astro           # Headline + interactive language preview
│   ├── Benefits.astro       # Three core merchant benefits
│   ├── Pricing.astro        # Starter plan ($19/month)
│   └── SignupForm.astro     # Client validation, UTM capture, dataLayer push
└── pages/
    ├── index.astro          # Default English landing page (/)
    └── [lang]/index.astro   # Localized routes (/es/, /fr/, /de/, /ja/, /pt/)
scripts/verify.mjs           # Headless Chrome 390px + form + dataLayer checks
```

## Key Technical Choices

- **Zero JS framework bundle**: Pure static Astro HTML with inlined CSS (`inlineStylesheets: 'always'`) and system UI fonts, avoiding render-blocking stylesheets or webfont downloads.
- **Locale-driven copy**: Page copy and localized storefront previews live in `src/locales/*.json` with typed contracts in `src/types/landingType.ts`.
- **Marketing & SEO hygiene**: Includes `<title>`, `<meta name="description">`, canonical URL, Open Graph (`og:title`, `og:description`, `og:image`), `SoftwareApplication` JSON-LD, URL UTM parameter capture into hidden inputs, and exact `window.dataLayer.push({event: "generate_lead", plan: "starter"})` on valid submission.

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Output static site to dist/
npm test         # Run headless Chrome checks against dist/
```

## Deploying

Set `SITE_URL` in your hosting environment (or update `site` in `astro.config.mjs`) to your production domain so `canonical`, `og:url`, and `og:image` point to your live URL:

- **Cloudflare Pages / Netlify / Vercel**: Build command `npm run build`, output directory `dist`.
- **GitHub Pages**: Push to `main` with `.github/workflows/deploy.yml` enabled.
