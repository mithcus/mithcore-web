# MITHCORE production deployment audit — 21 September 2026

Historical snapshot before the approved production preparation. The subsequent configuration, Node 24 verification, and branch preparation are recorded in [production-preparation.md](production-preparation.md). The findings below retain the original audit context.

Audited commit: `7a0a6ba54c46efa5e1bec8e8332eefa7be55b403`, branch `codex/mithcore-site`.
Scope: repository inspection and local verification. Application code, approved design, dependencies, hosting, and DNS were not changed. This report is the only tracked-file addition.

## 1. CURRENT ARCHITECTURE

| Area | Verified implementation |
| --- | --- |
| Framework | Next.js **16.3.5**, React / React DOM **19.3.0**, matching both installed packages and `package-lock.json`. The manifest specifies compatible ranges beginning at Next 16.2 / React 19.2. |
| Router | App Router, with separate EN and TR root layouts. Public pages: `/`, `/tr/`, `/privacy/`, `/tr/gizlilik/`. No Pages Router or parameterized routes. |
| Package manager | npm; committed lockfile v3. Local verification used Node **25.6.0**, npm **11.8.0** on macOS. No `engines`, `packageManager`, `.nvmrc`, or `.node-version` pin. |
| Scripts | `dev`: `next dev --hostname 127.0.0.1`; `build`: `next build --webpack`; `lint`: `eslint .`; `typecheck`: `tsc --noEmit`. No configured test script or repository test suite. |
| Next configuration | `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`, `poweredByHeader: false`, `experimental.globalNotFound: true`. No base path, custom image domains, redirects, rewrites, or runtime headers. |
| TypeScript / CSS | TypeScript 5.9.3, strict checking, bundler resolution, no emit, Next plugin and `@/*` alias. Tailwind 4.3.3 with PostCSS and shared CSS. |
| Localization | Typed local EN/TR dictionaries, explicit static routes, `html lang="en"` / `"tr"`, localized metadata and privacy pages. Language links preserve section hashes; no cookie, host, geolocation, or request-based locale selection. |
| Components / interaction | Two client entry modules: `header.tsx` and `language-switch.tsx`, with their imports. Other page content renders at build time. Native modal menu and native product disclosure; CSS transitions and hover effects. No animation library, continuous animation, pointer-tracking loop, or polling. Browser APIs are used in effects/subscriptions or event handlers. |
| Images | Local `public/` assets. `next/image` is unoptimized globally; no `/_next/image` service is needed. Hero uses explicit responsive WebP sources and reserved dimensions. Arcveni preview and About illustration are HTML/CSS/SVG. |
| Fonts | Self-hosted Inter variable Latin / Latin Extended WOFF2, `font-display: swap`, Latin preload and Unicode subsets. No external font requests. `@fontsource-variable/inter` supplies font provenance/assets; it is not imported into the browser bundle. |
| APIs / route handlers | No application API routes or `route.ts` handlers. `robots.ts`, `sitemap.ts`, and `manifest.ts` are metadata routes explicitly marked `force-static` and exported as files. |
| Server requirements | No middleware/proxy, Server Actions, `server-only` imports, SSR, ISR, dynamic rendering, authentication, database, or server-side contact processing. No `cookies()`, `headers()`, draft mode, request-time redirects/rewrites, or runtime environment lookups. |
| Build tooling | `scripts/render-brand-assets.mjs` uses Node filesystem APIs, Sharp, and `ImageResponse` to regenerate committed assets manually. It is not a route or part of `npm run build`; deployed requests never run it. |
| Services / contact | No application fetch calls, analytics, trackers, storage integration, external image service, or contact form. Contact uses `mailto:info@mithcore.com` with a localized subject. Optional social links are omitted when unconfigured. |
| Hosting records / Git | `.openai/hosting.json` records the previous Sites project but is not included in `out/` or required at runtime. There is **no configured Git remote and no local `main` branch**. |

Four build-time public variables exist in `src/lib/site-config.ts`: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, and `NEXT_PUBLIC_GITHUB_URL`. Only `.env.example` exists locally; none of those variables were set in the audit environment. Changes to them require a rebuild. No secret is required by the current application.

Repository-wide URL checks found one active previous-host fallback: `https://mithcore-product-company.mithcus.chatgpt.site`. Loopback URLs are confined to development instructions/scripts; the example production URL is confined to README configuration guidance. No obsolete Outlook email, TODO production destination, bare `#` destination, fake social link, or application link to localhost was found. Arcveni's explicitly labeled development preview is intentional content, not a staging URL.

## 2. STATIC EXPORT VERDICT

**A. STATIC EXPORT READY**

This classifies architectural compatibility. The production-origin configuration below must still be completed before public launch.

- The existing normal production build succeeded with export mode already enabled. No feature was removed or disabled during this audit.
- Every build route was marked static. `out/` contains 77 files, approximately 2.77 MiB, including the four public page HTML files, `404.html`, metadata files, CSS, JS, fonts, images, and static Next navigation payloads.
- Server Components execute at build time. Client React interactions operate in the browser. Neither requires a deployed server for this implementation.
- Static metadata generation, explicit locale routes, unoptimized local images, and absence of request-time features satisfy the installed Next.js static export guide.
- The complete output was served by a plain local file server, not `next dev` or a Next application server. Page refreshes, client navigation, localization, anchors, menu, disclosure, and error page were checked.

Expected output includes `out/index.html`, `out/tr/index.html`, `out/privacy/index.html`, `out/tr/gizlilik/index.html`, `out/404.html`, `out/robots.txt`, `out/sitemap.xml`, and `out/manifest.webmanifest`. Generated `404/index.html` and `_not-found/index.html` also exist.

## 3. BLOCKERS

**No static-export or application-runtime blocker was found.** Two launch prerequisites remain:

1. **Production origin is unconfigured.** `src/lib/site-config.ts:4` falls back to the existing Sites address. This audit's actual output therefore uses that address in canonical and alternate links, OG/Twitter image URLs, OG page URLs, sitemap, robots sitemap URL, and Organization URL/logo. Set `NEXT_PUBLIC_SITE_URL` to the confirmed primary HTTPS origin and rebuild before publishing to the MITHCORE domain. The email address does not establish whether the primary website should use the apex domain or `www`, so no replacement was invented.
2. **GitHub delivery is not set up in this checkout.** The proposed GitHub → Pages workflow needs the intended repository and an agreed production branch. `main` cannot be treated as an existing branch yet.

## 4. MINOR CHANGES REQUIRED

No application code change is required to enable static export.

- Supply the confirmed `NEXT_PUBLIC_SITE_URL` as a build variable, without a path or trailing slash. Retain `info@mithcore.com`; leave social variables empty unless verified destinations are supplied.
- Before setting up CI, select and pin a supported Node LTS version, then run a clean `npm ci` and verification on it. The current audit proves the build on Node 25.6.0, not the Cloudflare Linux build image. Cloudflare's documented v3 default is Node 22.16.0, and `NODE_VERSION` / `.node-version` / `.nvmrc` can override it. Next's installed engine requirement is `>=20.9.0`; the lockfile includes Linux native package variants. [Cloudflare build image](https://developers.cloudflare.com/pages/configuration/build-image/)
- Update README deployment guidance when the target origin and GitHub repository are decided. Review the EN/TR privacy text's private-preview sentence against the final hosting configuration. These are documentation/content follow-ups, not export blockers.

## 5. PRODUCTION READINESS ISSUES

| Check | Result |
| --- | --- |
| Titles / descriptions / social metadata | Present and localized on all four pages. OG title, description, locale, alternate locale, image size/alt and Twitter large-image metadata are present. Absolute URLs have the origin issue in section 3. |
| Canonical / language metadata | Each page has its own canonical and reciprocal EN/TR plus `x-default` links. HTML language remains correct after navigation and switching. |
| Sitemap / robots / 404 | Four public URLs with language alternates; robots allows indexing and references the sitemap. Custom bilingual 404 is exported with noindex metadata. The local server returns 404 for missing paths; Cloudflare's edge behavior remains a post-deployment smoke test. |
| Icons / theme | Current SVG and 16/32/48 PNG favicons, multi-size ICO, 180px Apple icon, and 192/512px manifest icons resolve. Theme color is `#101313`. No unused legacy brand image or obsolete logo reference was found. |
| Brand / Arcveni | Current MITHCORE wordmark, flat M icon, and original hero artwork remain. Arcveni is correctly named and marked coming soon, with labeled sample data. No invented product destination exists. |
| Navigation / CTAs | Products → `#products`; Expertise → `#expertise`; About → `#about`; Let's talk / Start a project → `#contact`; Explore our products → `#products`, with locale-preserving home paths where needed. A closer look is a working native disclosure, not a missing link. Privacy and language links resolve. Contact is `mailto:info@mithcore.com`. |
| Assets | 19 selected asset/metadata endpoints returned 200. Exported HTML/CSS references were checked against exact filename casing; no missing references. Images include dimensions; SVGs render. Hero WebPs are about 19/39/91 KiB. Fonts are about 47/83 KiB. Social PNGs are about 552 KiB each at 1200×800 and are not part of the visible page image load. |
| Performance | Initial script tags total approximately 177 KiB gzip per route, primarily the framework and shared client code; this is a measurement, not a field performance score. No large optional interaction library, external request, or perpetual animation was observed. Local Chrome cold-page layout checks recorded CLS 0. |
| Accessibility / layout | 36 layout cases across Chrome 153.0.8010.48, Firefox 155.0, and WebKit 26.6; all four pages at 320/390/1440px. No page overflow, unloaded images, missing/duplicate H1, wrong page language, or interactive target below the check's 24px threshold. 27 axe WCAG A/AA checks, including 404s, returned zero violations. |
| Keyboard / motion / hydration | 32 behavior assertions passed, including skip link, dialog focus/Escape return, body unlock, desktop resize, disclosure keyboard/focus, locale hashes, translated privacy routes, legacy `#work`, and reduced motion. No runtime exception or hydration error. Chrome/WebKit additionally passed native Next Link privacy and brand-return navigation. |

Warnings and limitations were retained:

- The build announces experimental `globalNotFound`. It supports the existing two root layouts; the custom 404 exports successfully. This is an upgrade-maintenance consideration, not a current deployment blocker.
- Next automatically injects `noindex` on 404s in addition to the explicit `noindex, nofollow` metadata. Both are restrictive. An initial audit selector assumed one robots tag; the harness was corrected, without changing the site, and the full browser check passed.
- Deliberately requesting the missing-page test URL produced expected 404 console messages. Focused network verification confirmed no unexpected HTTP failures or console warnings on valid routes. Chrome recorded canceled background fetches; local logs show successful HEAD responses and the installed Next code performs HEAD checks for static-export prefetching. Canceled prefetches were also seen while navigating in the wider matrix; functional navigation passed. Raw cancellation events are preserved in the evidence.
- `npm ls --depth=0` reported six locally extraneous optional/WASM-related packages. Their installed versions match lockfile entries; build and checks passed. No packages were added or pruned. A clean CI install is still to be verified.
- Browser checks use emulation, not physical devices; automated accessibility and local CLS checks are not a full accessibility certification or production performance measurement. Email links were checked without sending email; mailbox delivery, Cloudflare headers/TLS and real-domain routing were not tested.

Verification commands and results:

| Command / check | Result |
| --- | --- |
| `npm ls --depth=0`, `node --version`, `npm --version` | Versions inspected; optional-package note above. |
| `git status --short`, `git branch --list`, `git remote -v`, `git grep`, `rg`, source/config/doc reads | Clean starting tree; branch and remote findings above; architecture and URL inventory complete. |
| `npm run lint` | Passed, no lint warnings. |
| `npm run typecheck` | Passed. |
| `npm run build` | Passed using `next build --webpack`; **`out/` successfully generated**. All reported routes static. |
| Repository tests | No test script/suite configured; none claimed as run. |
| Temporary Node export/asset inspection | Passed: generated paths, exact casing, asset sizes/dimensions, static manifest, and client entry count. |
| `python3 /tmp/mithcore-deployment-audit/serve.py` | Local file-only preview with exported custom 404 response. |
| `node /tmp/mithcore-deployment-audit/browser-audit.mjs` | Final run passed the counts above; results in `browser-report.json` and `browser-summary.json`. |
| `node /tmp/mithcore-deployment-audit/navigation.mjs` | Focused navigation/HTTP verification completed; `navigation.json` retains results and cancellation events. |

Dependencies were already installed, so no install was run. Local logs, temporary harnesses, screenshots, and JSON evidence are in `/tmp/mithcore-deployment-audit/`; they are session artifacts, not deployment inputs. Existing installed Playwright/axe tools were reused without adding project dependencies.

## 6. RECOMMENDED CLOUDFLARE ARCHITECTURE

**GitHub → Cloudflare Pages → Next.js Static HTML Export → confirmed MITHCORE domain.**

| Pages setting | Recommendation for this repository |
| --- | --- |
| Framework preset | `Next.js (Static HTML Export)` |
| Root directory | Repository root |
| Production branch | `main` after establishing it in the intended GitHub repository; current branch is `codex/mithcore-site` |
| Build command | **`npm run build`** — preserves the existing, verified `next build --webpack` command |
| Build output directory | **`out`** |
| Build variables | Confirmed `NEXT_PUBLIC_SITE_URL`; `NEXT_PUBLIC_CONTACT_EMAIL=info@mithcore.com`; chosen/pinned Node LTS version |
| Application runtime | None; no Pages Functions, Worker, database, or vinext adapter |

Cloudflare documents this static preset with output `out`. Its generic build command is `npx next build`; this repository explicitly uses Webpack, so the recommendation intentionally uses its tested npm script. [Cloudflare static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)

Keep the complete export, including static Next navigation payloads and top-level `404.html`. Directory index routing matches the existing trailing-slash paths; the top-level error page also avoids Pages' default SPA fallback. No wildcard rewrite or custom cache rule is required. [Cloudflare serving behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)

Cloudflare currently recommends vinext for Next.js applications running on Workers. This application has no server-runtime requirement, so that additional architecture is unnecessary. [Cloudflare Workers Next.js guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)

## 7. PROPOSED DEPLOYMENT STEPS

These are proposed future actions; no deployment or resource creation was performed.

1. Confirm the primary HTTPS website origin and intended GitHub repository. Keep `info@mithcore.com` as the contact address.
2. Establish the reviewed source on the agreed production branch, preferably `main`, preserving `package-lock.json`; pin the chosen Node LTS version.
3. Supply the confirmed origin and run `npm ci`, lint, typecheck, and `npm run build` on that runtime. Recheck generated canonical, hreflang, OG/Twitter, JSON-LD, robots, and sitemap URLs for the production origin.
4. When deployment is authorized, create a Pages Git integration using the settings above. Verify its initial `pages.dev` deployment: all four routes directly and through navigation, trailing slashes, static payloads, error status, contact and language behavior, images, fonts, icons and metadata. Branch previews should retain Cloudflare's default `X-Robots-Tag: noindex`; the production hostname is a separate case. [Cloudflare preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
5. After the deployment is approved, attach the confirmed custom domain through Pages, configure the required DNS, and verify TLS and canonical-host redirects. Preserve existing email DNS when doing that later work. Verify the final public origin before treating launch as complete. [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)

**Exact next action:** provide the intended primary website URL (apex versus `www`) and GitHub repository destination. The next implementation step is build-origin/runtime/Git preparation; an architecture migration is not needed.

Files changed: only `docs/cloudflare-production-audit.md` added. The ignored `out/` and `.next/` build artifacts were regenerated locally. No application source or configuration changes, dependency changes, commits, pushes, publishing, domain connection, DNS edits, or Cloudflare resources were made.
