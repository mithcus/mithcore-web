# MITHCORE brand assets

## Final vector identity

`public/brand/mithcore-wordmark.svg` preserves the approved wordmark exactly: identical path geometry, optical spacing, rounded joins, 3.1-unit stroke, and 207 × 30 viewBox. It contains vector paths rather than font-dependent lettering. Navbar, footer, Organization metadata, and the existing social cards use this asset. The wordmark is already monochrome: changing its single foreground stroke color produces a dark or other single-color version without changing the geometry. Scale the viewBox proportionally for presentation use; keep the original proportions and spacing.

`public/brand/favicon.svg` uses only the wordmark's geometric M on the Mithcore dark background. It is flat, off-white, and deliberately bolder at small sizes. No modular symbol or micro-details remain in the favicon.

`favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `icon-192.png`, `icon.png` (512px), and `apple-touch-icon.png` (180px) are generated from this SVG by `scripts/render-brand-assets.mjs`. The root `favicon.ico` contains 16, 32, and 48px variants. `src/lib/brand-assets.ts` centralizes versioned icon URLs for both languages, the error page, and web manifest. Increment the revision whenever replacing icon artwork to avoid stale browser caches. The unversioned root fallback also contains the same M.

`src/components/core-framework.tsx` is the About section's architectural schematic: three isometric frames, localized Product / Design / Engineering labels, and a small mint shared core. It uses the existing graphite/mint tokens and thin vector edges. The labels remain 14px HTML text as the vector scales on mobile. The surrounding copy conveys the same concept, so the graphic is hidden from assistive technology. The hero object and its responsive assets remain unchanged.

## Preserved hero

`public/brand/core-sculpture.webp` is the original 1254 × 1254 image, created for this website with the built-in image-generation tool. No stock or third-party artwork is used. Responsive 640 and 960 pixel WebP derivatives reduce mobile transfer size; the critical hero loads eagerly.

Original generation brief:

> A premium abstract 3D modular sculpture made from three or four chunky architectural squared U-shaped interlocking frames creating one precise, cohesive core. Graphite and dark brushed aluminum, with one inner vertical mint-green translucent glass module. Deep graphite seamless studio background #101313. Polished isometric product render, expensive industrial design suggesting structure and software modules. Centered square composition; object fills 80% with margins. Tactile brushed metal, fine chamfered edges, realistic glass, soft studio lighting, restrained #b6f2ca reflections. No text, logos, devices, UI, obvious circuits, purple, or neon glow.

## Localized brand cards

`public/brand/social-en.png` and `social-tr.png` are 1200 × 800 compositions rendered from reusable HTML/CSS, the exact wordmark SVG, and the original sculpture. This keeps the requested brand-asset update consistent across locales without re-generating the sculpture or approximating the logo as raster lettering. The locale headlines match the website.

Run `node scripts/render-brand-assets.mjs` to rebuild these cards and icon exports. The script uses the installed Next.js ImageResponse and Sharp dependencies; no remote assets are fetched.

## Product preview and typography

The Arcveni dashboard examples in `public/products/` are localized ImageGen mockups based on the daily overview in the Arcveni website hero (`arcveni-web` at `e532550`). All figures are illustrative. The first example shows wholesale tableware. The second shows a children’s clothing retailer with a floral dress, a striped T-shirt and denim overalls in the low-stock list.

Use `arcveni-wholesale-{tr,en}.webp` and `arcveni-retail-{tr,en}.webp`. Keep the complete dashboard visible across screen sizes. Encode with WebP quality 93 and smart subsampling. Check that each summary and its chart label use the same sales total, with the thousands separator for that language.

The site uses self-hosted Inter, licensed under the SIL Open Font License included in `public/fonts/OFL.txt`. Brand-card body copy uses the bundled Next.js image renderer font; the wordmark itself is always the same original vector.
