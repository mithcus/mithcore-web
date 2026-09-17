# MITHCORE brand assets

## Vector identity

`public/brand/wordmark.svg` is the original uppercase MITHCORE wordmark. Its continuous strokes, squared proportions, controlled spacing, and softened corners echo the preserved hero sculpture. The header and footer use this wordmark without a separate symbol.

`public/brand/icon.svg` uses the wordmark’s M letterform for favicon and app-icon use. It replaces the former square-module symbol. PNG and ICO exports are rendered by `scripts/render-brand-assets.mjs`.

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
