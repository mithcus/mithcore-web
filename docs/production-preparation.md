# MITHCORE production preparation — 21 September 2026

The approved deployment architecture is GitHub → Cloudflare Pages → Next.js Static HTML Export → **https://mithcore.com**. Preparation was completed locally. No Cloudflare deployment, resource creation, DNS change, domain connection, or redirect was performed. Approved page copy, visual assets, components, CSS, routing, and bundler remain unchanged.

## Changes

| File | Change |
| --- | --- |
| `src/lib/site-config.ts` | Central site URL now defaults to `https://mithcore.com`; the public environment override is trimmed. Removed the previous-host fallback. |
| `.env.example` | Sets `NEXT_PUBLIC_SITE_URL=https://mithcore.com`; confirmed email remains `info@mithcore.com`. |
| `.nvmrc` | Pins **24.21.0**. |
| `package.json` | Requires Node `24.x`; existing scripts and dependency ranges retained. |
| `package-lock.json` | Adds only the matching root `engines.node` metadata. No package version, resolution, or integrity change. |
| `README.md` | Documents Node selection, confirmed production origin, Pages settings, and the later domain plan. |
| `docs/cloudflare-production-audit.md` | Preserves the preceding audit as a historical snapshot and links to this preparation report. It was previously untracked. |
| `docs/production-preparation.md` | This report, verification results, URL classification, and publication instructions. |

`next.config.ts` still uses `output: "export"`, `trailingSlash: true`, and `images.unoptimized: true`. `npm run build` still executes `next build --webpack`. `.gitignore` already excludes `node_modules`, `.next`, `out`, `.env`, `.env.local`, `.env.*.local`, `.DS_Store`, and TypeScript build info; `.env.example` is explicitly included. No ignore-file change was necessary.

## Production configuration and Node

`NEXT_PUBLIC_SITE_URL=https://mithcore.com` is the production build setting. The same confirmed origin is the safe central default when that variable is absent or blank. Metadata generation continues to use the existing central configuration, rather than duplicating the hostname across page files. The four canonical URLs are:

- `https://mithcore.com/`
- `https://mithcore.com/tr/`
- `https://mithcore.com/privacy/`
- `https://mithcore.com/tr/gizlilik/`

Generated alternate URLs, OG URLs, OG/Twitter images, Organization URL/logo, sitemap entries and the robots sitemap reference use the same origin. Public configuration is frozen into the static build; rebuild after changing it.

Node **24.21.0 Krypton LTS** was selected from the official release index and [release page](https://nodejs.org/en/blog/release/v24.21.0). The official macOS arm64 archive was downloaded outside the repository and its SHA-256 verified against the official release checksum file. Clean installation, lint, typecheck, build, and browser verification used that Node version, with its bundled npm **11.19.0**. npm was not separately pinned, and the machine's global Node installation was not replaced.

The root `.nvmrc` is the version source for local tooling and Cloudflare Pages. A future GitHub Actions workflow should read that same file through `actions/setup-node`'s `node-version-file`; no GitHub workflow or repository was created in this task. `package.json`'s `engines` declares the allowed major, but Pages v3 does not select Node from `engines` alone. A separate Pages dashboard `NODE_VERSION` is **not required** because `.nvmrc` is supported. If a dashboard override is used, it must be **24.21.0**. [Cloudflare build image documentation](https://developers.cloudflare.com/pages/configuration/build-image/)

## Repository and hygiene checks

Before Git changes, the checkout was on `codex/mithcore-site`, with five commits and no remote. Its only untracked source file was the preceding audit report. The branch was renamed to **`main`** without rewriting, resetting, or dropping commits. A local preparation commit records these reviewed changes; no remote exists and nothing was pushed.

All 125 text blobs reachable from the existing commit history were scanned for common private-key, provider-token, credential-URL, and assigned-secret patterns. No candidate secret or historical private `.env` path was found. The only local environment file was the public `.env.example`. Generated directories and `.DS_Store` were not tracked. The final working-tree text scan likewise found no credential pattern. This is a repository hygiene check, not a guarantee that arbitrary secrets can be recognized by pattern matching.

Occurrences were classified before deciding what to change:

| Occurrence | Classification and action |
| --- | --- |
| Previous `chatgpt.site` fallback in `src/lib/site-config.ts` | Could affect production metadata: replaced with the confirmed origin. |
| Previous example origin and assigned-host instructions in README | Current setup instructions: replaced with actual production configuration. |
| `chatgpt.site` / previous-host findings in the preceding audit and earlier Git commits | Historical evidence: retained. Documentation and Git objects are not exported. |
| README loopback URL and `package.json`'s `127.0.0.1` development hostname | Intentional local development settings: retained; not production metadata. |
| `preview` in EN/TR content, Arcveni components, asset/QA documentation | Approved product mockup description, privacy explanation, or historical QA context: retained. No staging domain is used by the application. |
| Current favicon paths in `src/lib/brand-assets.ts`, asset generator and brand documentation | Valid current identity; all corresponding files resolve. No obsolete favicon destination found. |
| `.openai/hosting.json` | Previous Sites project identifier and static directory record; no authentication credential or production URL. Retained as history, absent from `out/`. |
| Placeholder links / TODO production URLs / obsolete email | None in application destinations. Optional social links remain omitted. The Git remote placeholder below is explicitly a future command template. |
| Generated Next polyfill's one `localhost` string | Third-party URL-parser handling of local file hosts, not an application origin, link, network destination, or metadata value. Left untouched. |
| Dependency registry URLs and dependency files | Package installation/framework code, not first-party production destinations; no dependency rewriting performed. |

The complete generated text output was searched. **No `chatgpt.site` reference remains anywhere in `out/`**, including HTML, JS, static navigation payloads, sitemap, robots, or manifest. Exact filename casing was checked for exported HTML/CSS resource paths; no missing path was found.

## Clean verification

The existing `.next/`, `out/`, and TypeScript incremental cache were removed before checking the clean build. The Node 24 binary directory was placed first on PATH for every npm command.

| Command / check | Result |
| --- | --- |
| `npm ci` | Passed: 360 packages installed, 361 audited, **0 reported vulnerabilities**. |
| `npm run lint` | Passed. |
| `npm run typecheck` | Passed. |
| `NEXT_PUBLIC_SITE_URL=https://mithcore.com npm run build` | Passed with Next.js **16.3.5**, React **19.3.0**, and Webpack. All reported routes static. |
| Lockfile comparison before/after `npm ci` | Identical SHA-256; the only source diff remains the explicit root Node-engine field. |
| Central-config checks | Missing, explicit production, and blank origin values all resolve to the confirmed production origin. |
| Static output | **`out/` exists**, with 77 files including EN/TR home and privacy pages, custom `404.html`, robots, sitemap, manifest, assets and static navigation payloads. |
| Plain HTTP file server | `/`, `/tr/`, `/privacy/`, `/tr/gizlilik/`, robots, sitemap and manifest resolve. A deliberately missing route returns exported bilingual 404 content with status 404 and noindex metadata. |
| Browser checks | Four page languages/canonicals, reciprocal alternates, OG/Twitter URLs, Organization metadata, 100 internal anchor/link instances, all 17 public files, Arcveni/product anchors, disclosure, hash-preserving locale switch and Next Link navigation passed. |
| Runtime/network | No unexpected HTTP failures or runtime exceptions. The deliberate 404 request produces the expected browser console message. |
| Repository tests | No project test suite/script exists; the focused static/browser checks above were run instead. |

Local browser checks used the already available Chrome/Playwright tooling. Cloudflare's Linux build environment and edge responses remain to be verified after deployment is authorized; no remote deployment was used to obtain these results.

Warnings retained in the logs:

- npm reports the locked **ESLint 9.39.5** version as no longer supported. Lint passes. Dependency upgrades were left outside this preparation change.
- npm **11.19.0** reports `unrs-resolver@1.12.2`'s postinstall as not covered by `allowScripts`. No blanket script approval or npm pin was added; installation and all checks succeeded with the default behavior.
- Next reports the existing experimental **`globalNotFound`** setting. Static export and custom 404 checks pass.

Logs, the downloaded verification runtime, checksum evidence, scanner summary, and temporary static/browser verification harness are in `/tmp/mithcore-production-prep/`. They are local session evidence and are not part of the repository or deployment output.

## Exact Cloudflare Pages settings

| Field | Value |
| --- | --- |
| Framework preset | **Next.js (Static HTML Export)** |
| Production branch | **main** |
| Root directory | Repository root |
| Build command | **npm run build** |
| Build output directory | **out** |
| Build environment variable | **NEXT_PUBLIC_SITE_URL=https://mithcore.com** |
| Node version | **24.21.0**, read from root `.nvmrc` |
| Dashboard `NODE_VERSION` | Leave unset; if explicitly configured, use **24.21.0** |

The contact email already defaults to `info@mithcore.com`; no contact secret or backend is needed. Leave unverified social URLs empty. Keep the complete `out/` directory and its `404.html`; no SPA rewrite, Pages Function, Worker, vinext adapter, or alternate bundler is required. [Cloudflare static Next.js configuration](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)

## Later domain plan — not implemented

Primary: **https://mithcore.com**. Secondary: **https://www.mithcore.com**.

After the Pages deployment and custom domain are authorized and verified, configure a **301** host redirect that preserves the path and query string. A later Cloudflare Single Redirect can match `http.host eq "www.mithcore.com"`, use dynamic target `concat("https://mithcore.com", http.request.uri.path)`, and enable **Preserve query string**. Required example:

```text
https://www.mithcore.com/products?x=1
→ 301 → https://mithcore.com/products?x=1
```

The example specifies redirect behavior; it does not create a `/products` application route. The current product section is `/#products`. Ensure DNS/proxy coverage and TLS for the secondary host when implementing the later rule, while preserving existing email records. [Cloudflare host redirect configuration](https://developers.cloudflare.com/fundamentals/manage-domains/redirect-domain/)

Keep the automatic production `*.pages.dev` hostname available for pre-launch verification. After custom-domain verification, redirecting that specific production hostname to `https://mithcore.com` is optional. Do not broadly redirect branch preview hostnames. No `_redirects` file, DNS record, edge rule, or Next redirect was added in this preparation.

## Next action

**Provide the intended GitHub repository URL.** A repository has not been created and no remote was invented. Once the supplied target is confirmed, the local connection command is:

```sh
git remote add origin <GITHUB_REPOSITORY_URL>
git remote -v
```

When publication to that supplied remote is authorized, use `git push -u origin main`. If the remote already has commits, inspect and reconcile them first; do not force-push over them. Cloudflare deployment remains a separate later instruction.
