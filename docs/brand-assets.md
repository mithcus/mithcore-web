# MITHCORE brand assets

## Vector identity

`public/brand/wordmark.svg` is the original uppercase MITHCORE wordmark. Its optically spaced letter pairs, squared proportions, and small shared chamfer in the O and R echo the preserved hero sculpture. Spacing is adjusted per pair, rather than applying uniform tracking. The header and footer use this wordmark without a separate symbol.

`public/brand/symbol.svg` is a compact pair of joined frames with shared negative space. Its clipped corner matches the O/R detail; it is not a letter monogram. The SVG uses one foreground color and works in monochrome. `core-icon.svg` adds the dark application-icon background. The About diagram interprets the same geometry as three planar modules around a mint core, with localized Product / Design / Engineering labels.

`favicon-16.png`, `favicon-32.png`, `core-192.png`, `core-512.png`, and `apple-touch-icon.png` are rendered from this one symbol by `scripts/render-brand-assets.mjs`. The root `favicon.ico` contains 16, 32, and 48 pixel variants. The old icon assets have been removed. `src/lib/brand-assets.ts` centralizes icon metadata and versioned URLs for both languages, error pages, the web manifest, wordmark, and social artwork. The version changes the browser cache key; the conventional root fallback also contains the current symbol.

## Preserved hero

`public/brand/core-sculpture.webp` is the original 1254 × 1254 image, created for this website with the built-in image-generation tool. No stock or third-party artwork is used. Responsive 640 and 960 pixel WebP derivatives reduce mobile transfer size; the critical hero loads eagerly.

Original generation brief:

> A premium abstract 3D modular sculpture made from three or four chunky architectural squared U-shaped interlocking frames creating one precise, cohesive core. Graphite and dark brushed aluminum, with one inner vertical mint-green translucent glass module. Deep graphite seamless studio background #101313. Polished isometric product render, expensive industrial design suggesting structure and software modules. Centered square composition; object fills 80% with margins. Tactile brushed metal, fine chamfered edges, realistic glass, soft studio lighting, restrained #b6f2ca reflections. No text, logos, devices, UI, obvious circuits, purple, or neon glow.

## Localized brand cards

`public/brand/social-en.png` and `social-tr.png` are 1200 × 800 compositions rendered from reusable HTML/CSS, the exact wordmark SVG, and the original sculpture. This keeps the requested brand-asset update consistent across locales without re-generating the sculpture or approximating the logo as raster lettering. The locale headlines match the website.

Run `node scripts/render-brand-assets.mjs` to rebuild these cards and icon exports. The script uses the installed Next.js ImageResponse and Sharp dependencies; no remote assets are fetched.

## Product preview and typography

Arcveni’s mockup is the existing original HTML/CSS/SVG development preview. Its sample figures are illustrative UI data, not business results. Arcveni is the only named product on the site. Consumer products, B2B SaaS, and mobile apps are focus areas, with no fabricated portfolio products.

The site uses self-hosted Inter, licensed under the SIL Open Font License included in `public/fonts/OFL.txt`. Brand-card body copy uses the bundled Next.js image renderer font; the wordmark itself is always the same original vector.
