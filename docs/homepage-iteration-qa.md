# Homepage iteration — 20 September 2026

## Changes

- Arcveni's outer presentation now uses the existing graphite surface, text, mint, and divider tokens. The original desktop editorial/preview ratio and existing tablet/mobile breakpoints remain. The light application UI sits inside a dark inset viewport; the dashboard DOM, sample content, and locale formatting are preserved.
- The viewport lifts 4px and its border responds on hover. The disclosure arrow shifts 3px and rotates downward when its native details element opens. Movement is CSS-only, finite, and restricted to fine pointers with hover and no reduced-motion preference. There are no new client components, dependencies, pointer listeners, or perpetual animations.
- The About graphic was replaced with three architectural frames around a translucent mint core, with localized Product / Design / Engineering labels. Thin SVG edges and solid tonal fills use the existing tokens. Labels are separate 14px text so they remain readable when the diagram scales. The graphic is decorative because the adjacent text already explains the concept. It is intentionally static.
- Arcveni's ownership label, status, and mobile caption are now 14px. Existing body text, site-wide hierarchy, and section spacing were retained. A constrained grid column prevents the new About graphic from expanding its mobile parent.

## Preserved

Hero composition, sculpture, copy, headline sizes, navigation, Products introduction, What We Build structure, How We Build, mint CTA, and footer were deliberately left unchanged because they already fit the approved direction. Before/after desktop screenshots of the hero, focus section, process section, and CTA match pixel-for-pixel. Footer source and styles are unchanged in this iteration. The confirmed contact address remains `info@mithcore.com`.

## Validation

- Existing lint, TypeScript, and production build pass. There is no configured project test script; focused browser checks cover the changed behavior.
- Chrome 153.0.8010.48, Firefox 155.0, and WebKit 26.6: both locales at 320, 375, 390, 430, 768, 1024, 1280, and 1440px (48 layout cases). No horizontal page overflow, clipped text, or undersized interactive targets. The hero's intentional internal artwork extension remains unchanged and stays within the page.
- Twelve axe-core WCAG A/AA checks (EN/TR at 390 and 1440px in all three engines) show zero violations. This is an automated sanity check, not certification.
- Internal routes/anchors and email links resolve; language switching preserves section anchors and translated privacy routes. Product disclosure works with Enter and has a visible 2px focus outline. Menu Escape/focus return, background isolation, desktop resize, and section-navigation dismissal pass. One immediate Chrome assertion ran before the dialog close callback completed; a focused recheck awaiting actual cleanup passed in all three engines, without a site change.
- Measured hover translation is -4px on desktop and 0px for both reduced-motion and touch contexts. The disclosure works in all three modes. The original static page remains complete without animation.
- Production screenshots were inspected for the redesigned product and About sections across desktop, tablet, and the four small-screen widths. No console errors or runtime exceptions were observed in the production matrix.
- No production dependency, animation library, or new client-side JavaScript was added. The new schematic is inline SVG/HTML with reserved dimensions.

Browser evidence is saved in `/tmp/mithcore-iteration-qa/` for this session. Mobile checks use viewport emulation rather than physical devices. This report supersedes the prior About/product presentation described in `final-refinement-qa.md`.
