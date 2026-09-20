# Refactor verification — 17 September 2026

Historical record. The final identity, verified contact address, and current QA results supersede the intermediate states below; see [final-refinement-qa.md](final-refinement-qa.md).

## Scope

Preserved the near-black/mint palette, original hero sculpture, Arcveni interface, bilingual routes, and static Next.js architecture. Replaced the primary identity with the original uppercase SVG wordmark and derived M favicon. Consolidated the former portfolio concepts and expertise into one focus section. Arcveni remains the only named product and is marked coming soon.

## Verified

- English and Turkish at 375, 390, 768, 1024, 1440, and 1600 CSS pixels: no horizontal page overflow or clipped dashboard content. Mobile product UI uses a simplified, readable composition.
- Desktop navigation, mobile section links, home links, and back-to-top links reach their targets. The legacy `#work` anchor points to the consolidated focus section.
- Language switching preserves section anchors. Privacy switches between `/privacy/` and `/tr/gizlilik/`; the document language and selected locale update correctly.
- The native modal menu isolates background content, supports keyboard traversal and Escape, restores focus to its trigger, releases scroll locking, and closes when navigating home or resizing to desktop.
- The skip link focuses the main landmark. Product disclosure opens and closes with Enter. Focus indicators are visible on dark, mint, and light surfaces.
- One H1 per exported page. Shared sections use H2/H3 hierarchy; decorative artwork is hidden from assistive technology. Arcveni has a localized development-preview description.
- Rendered text contrast was checked against its containing solid background. The dashboard sample label and transaction arrows were corrected to at least 4.5:1; remaining visible copy passed applicable AA thresholds. Reduced-motion CSS disables smooth scrolling and transitions.
- All visible images loaded. No browser console warnings or errors were observed during the checks. Mobile hero source is about 19 KB, compared with the preserved 93 KB full-size source.
- Both social cards and app icons use the same vector identity. Brand-card source is reproducible without network access.
- ESLint, TypeScript, and the production static export pass. Export checks verified one H1 per page, locale attributes, canonical URLs, the manifest, and 126 internal links, anchor targets, and image paths across seven exported HTML files (including generated error-page variants).

## Remaining configuration

No verified public contact address or social URLs have been supplied. The site continues to show its localized contact-availability message; no fabricated address or inactive action was added. Browser QA used the available in-app browser, rather than a full cross-browser device lab. Privacy copy and hosting access should be reviewed when launching publicly.


## Focused refinement — 18 September 2026

- Preserved the hero headline, sculpture, page composition, palette, type family, and section spacing. Updated the eyebrow to “PRODUCTS · DESIGN · ENGINEERING” and its natural Turkish equivalent.
- Refined optical spacing and the O/R letterforms. Navbar, footer, and social cards share the exact SVG wordmark. A complementary two-frame symbol replaces the M monogram; the About Venn diagram is now a planar modular illustration.
- Arcveni now shows Overview / Sales / Products / Inventory / Customers and a restrained inventory-review row. Supporting copy explicitly names sales, inventory, customers, and daily operations. The approved tagline, ERP category, coming-soon status, and sample-data disclosure remain.
- Small labels are 13–14px, capability/supporting labels 15px, and most preview UI text 13px. No layout grid or hero typography changed.
- Both locales checked at 375, 390, 768, 1024, and 1440px: no page overflow or clipped dashboard text. The mobile menu and disclosure still work. No browser console errors or warnings observed.
- Inspected the 16px and 32px favicon exports at actual size. The browser asset inventory confirms requests for the new versioned SVG and ICO, rather than just their presence in metadata. The original icon files are removed and the root fallback is replaced. Native tab-chrome inspection is blocked by the host app, so a screenshot of the actual tab icon could not be obtained.
