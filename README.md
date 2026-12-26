# MITHCORE

Bilingual company and product website built with Next.js App Router, TypeScript, Tailwind CSS 4, and React Server Components. The complete site exports to static HTML. Client components handle navigation, language switching and the copy email button. The mobile menu uses a native modal dialog for keyboard focus containment, Escape dismissal, and background isolation. Arcveni's native disclosure expands the product description and the example dashboard together. The header follows the visible section when visitors scroll or switch languages and preserves the legacy `#work` link to Expertise.

## Run

```sh
nvm install
nvm use
npm ci
npm run dev
```

Use Node **24.21.0 LTS**, pinned in `.nvmrc`; `package.json` requires the Node 24 major. The `nvm` commands above read that version file. With another Node manager, select the same version before running npm. npm itself is not independently pinned. Any future GitHub Actions workflow should use `.nvmrc` as its `actions/setup-node` `node-version-file`.

The local preview is at `http://127.0.0.1:3000`. `npm run build` exports the production site to `out/`. Webpack is used for production builds because the local environment blocked a Turbopack compiler subprocess. `npm run lint` and `npm run typecheck` validate the source.

## Content and configuration

- `src/content/en.ts` and `src/content/tr.ts`: all page copy, navigation, accessibility labels, preview UI, and privacy text. Both implement the same typed dictionary.
- `src/content/products.ts`: owned products. Arcveni is marked coming soon; its preview uses illustrative data. Add another record with a visual and localized copy to add a product.
- `#references` features Deniz Bebe separately from owned products. The WebP previews in `public/references/` show the live [Turkish](https://www.denizbebe.com/tr) and [English](https://www.denizbebe.com/en) homepages. Capture desktop at 1280 × 838 and mobile at 390 × 768 with a 1.5 device scale factor (585 × 1152 pixels). Wait for fonts and imagery to load and the cookie notice to close. The browser picks the mobile view up to 540 CSS pixels wide. Each version links to its matching language.
- `src/lib/site-config.ts`: company name, site origin, and contact/social configuration. The default origin is the approved production URL, `https://mithcore.com`.
- `src/app/globals.css`: shared colors, typography, spacing, surfaces, and responsive composition. `src/app/arcveni.css` isolates the product preview.
- `src/components/brand.tsx`, `language-switch.tsx`, and `section-heading.tsx` provide shared interface elements. The homepage opens with the hero, followed by selected work, products, expertise, process, about and contact.

For local overrides, copy `.env.example` to `.env.local`. Configure these public values in the production build environment:

```dotenv
NEXT_PUBLIC_SITE_URL=https://mithcore.com
NEXT_PUBLIC_CONTACT_EMAIL=hello@mithcore.com
NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_GITHUB_URL=
```

The public email is `hello@mithcore.com`. It is the configuration default for the visible address, localized mail CTA, and Organization metadata. The email can be overridden with `NEXT_PUBLIC_CONTACT_EMAIL`. Empty social values render no links. Rebuild after configuration changes because these values are compiled into the static export. The canonical host is `mithcore.com`; use the HTTPS origin without a trailing slash. Metadata, sitemap, robots, and Organization data share this central configuration. The footer year is generated at build time; rebuild when the year changes.

## Localization and SEO

English is served at `/`, Turkish at `/tr/`. Privacy routes are `/privacy/` and `/tr/gizlilik/`. Language switching preserves the current section; privacy switching opens the translated privacy page. Each locale has a server-rendered `html lang`, its own metadata, canonical and alternate links, and localized social artwork. The export also includes sitemap, robots, app icons, manifest, and a bilingual 404 page. The 404 uses Next.js's experimental `globalNotFound` convention to support multiple locale root layouts.

Organization JSON-LD includes only supplied company facts and configured public URLs. The public contact email is included; unconfigured social links are omitted. The privacy page describes the actual implementation; review it against the final hosting and contact setup before public launch.

## Visual system

Graphite `#101313`, mint `#b6f2ca`, paper `#eaf0e9`; self-hosted Inter variable font with Latin and Latin Extended character sets. The original hero sculpture is preserved with 640, 960, and 1254 pixel WebP sources. The uppercase wordmark uses original SVG geometry, with its simple geometric M used for browser and app icons. The About schematic combines three architectural frames around a mint shared core, with EN/TR labels. Arcveni is presented inside a dark Mithcore frame while its application UI remains light. Its CSS-only 4px hover lift applies only to fine pointers with hover and no reduced-motion preference. Arcveni is the sole named product, clearly marked coming soon; its original HTML/CSS development preview has readable type and a dedicated mobile composition. One focus section describes consumer products, B2B SaaS, and mobile apps. No stock photography, customer claims, testimonials, or invented integrations are used.

Asset provenance and generation briefs are documented in `docs/brand-assets.md`. Font license: `public/fonts/OFL.txt`.

## Deployment

The approved target is **GitHub → Cloudflare Pages → Next.js Static HTML Export → https://mithcore.com**. Production preparation does not deploy the site or change DNS.

| Pages setting | Value |
| --- | --- |
| Framework preset | `Next.js (Static HTML Export)` |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `npm run build` |
| Build output directory | `out` |
| Build environment variable | `NEXT_PUBLIC_SITE_URL=https://mithcore.com` |
| Node version | `24.21.0` from `.nvmrc` |

Cloudflare Pages reads the root `.nvmrc`, so a dashboard `NODE_VERSION` variable is not required. If one is set, keep it at `24.21.0` to avoid a conflicting override. See [Cloudflare build version configuration](https://developers.cloudflare.com/pages/configuration/build-image/) and the [static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).

Run `npm ci`, `npm run lint`, `npm run typecheck`, and `npm run build` with the pinned Node version before publishing. Deploy the complete `out/` directory, including static Next navigation payloads and `404.html`. No application server, Pages Functions, Workers adapter, database, authentication, or external font service is required. No redirects or Cloudflare resources have been created.

The later domain plan is `https://mithcore.com` as primary and a permanent **301** from `www.mithcore.com` to the primary host, preserving path and query. For example, `https://www.mithcore.com/products?x=1` must become `https://mithcore.com/products?x=1`. This is a host-redirect example; the site's current product section is `/#products`. Keep the production `*.pages.dev` hostname available for pre-launch verification. After the custom domain is verified, redirecting that production hostname to the primary domain is optional. These redirects and DNS changes remain future work.

The prior Sites project record in `.openai/hosting.json` is retained as history. It is not a Cloudflare configuration file and is not included in `out/`. The original [deployment audit](docs/cloudflare-production-audit.md) records the state before this preparation; see [production preparation](docs/production-preparation.md) for the current checks and Git publication steps.
