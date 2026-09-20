# MITHCORE

Bilingual company and product website built with Next.js App Router, TypeScript, Tailwind CSS 4, and React Server Components. The complete site exports to static HTML. Only the navigation and language controls require client JavaScript. The mobile menu uses a native modal dialog for keyboard focus containment, Escape dismissal, and background isolation. Product details use a native disclosure. Language links preserve the section hash, including the legacy `#work` alias for the consolidated focus section.

## Run

```sh
npm ci
npm run dev
```

The local preview is at `http://127.0.0.1:3000`. `npm run build` exports the production site to `out/`. Webpack is used for production builds because the local environment blocked a Turbopack compiler subprocess. `npm run lint` and `npm run typecheck` validate the source.

## Content and configuration

- `src/content/en.ts` and `src/content/tr.ts`: all page copy, navigation, accessibility labels, preview UI, and privacy text. Both implement the same typed dictionary.
- `src/content/products.ts`: owned products. Arcveni is marked coming soon; its preview uses illustrative data. Add another record with a visual and localized copy to add a product.
- `src/lib/site-config.ts`: company name, site origin, and contact/social configuration. The fallback origin is this project's assigned Sites URL.
- `src/app/globals.css`: shared colors, typography, spacing, surfaces, and responsive composition. `src/app/arcveni.css` isolates the product preview.
- `src/components/brand.tsx`, `language-switch.tsx`, and `section-heading.tsx`: shared interface primitives. The home page composes dedicated hero, product, focus, process, about, and contact sections.

Copy `.env.example` to `.env.local` and supply verified public values before building:

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-confirmed-domain.example
NEXT_PUBLIC_CONTACT_EMAIL=info@mithcore.com
NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_GITHUB_URL=
```

The owner-confirmed public email is `info@mithcore.com`. It is the configuration default for the visible address, localized mail CTA, and Organization metadata. The email can be overridden with `NEXT_PUBLIC_CONTACT_EMAIL`. Empty social values render no links. Rebuild after configuration changes because these values are compiled into the static export. The current assigned site origin remains the canonical domain until the owner supplies a replacement. The footer year is generated at build time; rebuild when the year changes.

## Localization and SEO

English is served at `/`, Turkish at `/tr/`. Privacy routes are `/privacy/` and `/tr/gizlilik/`. Language switching preserves the current section; privacy switching opens the translated privacy page. Each locale has a server-rendered `html lang`, its own metadata, canonical and alternate links, and localized social artwork. The export also includes sitemap, robots, app icons, manifest, and a bilingual 404 page. The 404 uses Next.js's experimental `globalNotFound` convention to support multiple locale root layouts.

Organization JSON-LD includes only supplied company facts and configured public URLs. Contact/social data is omitted until configured. The privacy page describes the actual implementation; review it against the final hosting and contact setup before public launch.

## Visual system

Graphite `#101313`, mint `#b6f2ca`, paper `#eaf0e9`; self-hosted Inter variable font with Latin and Latin Extended character sets. The original hero sculpture is preserved with 640, 960, and 1254 pixel WebP sources. The uppercase wordmark uses original SVG geometry, with its simple geometric M used for browser and app icons. The About schematic combines three architectural frames around a mint shared core, with EN/TR labels. Arcveni is presented inside a dark Mithcore frame while its application UI remains light. Its CSS-only 4px hover lift applies only to fine pointers with hover and no reduced-motion preference. Arcveni is the sole named product, clearly marked coming soon; its original HTML/CSS development preview has readable type and a dedicated mobile composition. One focus section describes consumer products, B2B SaaS, and mobile apps. No stock photography, customer claims, testimonials, or invented integrations are used.

Asset provenance and generation briefs are documented in `docs/brand-assets.md`. Font license: `public/fonts/OFL.txt`.

## Deployment

The assigned private Sites project is recorded in `.openai/hosting.json`. Its static entrypoint is `out/index.html`. The output can also be served by another static host with directory index support and `404.html` error routing. No application server, database, analytics, authentication, or external font service is required. Sites may apply its own access gate to the private preview.
