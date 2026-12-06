---
name: svg-logo-illustrator
description: Design modern, illustrative SVG brand marks and app icons (squircle-framed, layered, gradient-rich, tactile or geometric) grounded in product aim and codebase/content analysis. Use when designing an illustrated app icon, flagship product logo, React/React Native BrandLogo SVG, or visual identity mark inspired by modern tactile, mesh-gradient, ribbon-monogram, negative-space pinwheel, or friendly mascot styles.
---

# SVG Logo & App-Icon Illustrator Skill

Use this skill to design crafted, product-grade illustrative SVG logos and app icons that directly reflect a product's **purpose, content, and brand personality**—using layered geometry, smooth gradients, negative-space reveals, and tactile depth instead of generic flat templates.

> **Visual Reference Library:** All 18 original, MIT-licensed reference studies (`.png` previews + `.svg` path sources) are stored in `references/`:
> - [references/README.md](references/README.md) — SVG construction recipes, color tokens, and path techniques
> - `01-warm-mesh-crest` … `09-peeled-corner-sticker` (warm mesh crest, dark glow monogram, layered study hub, segmented pinwheel, pastel companion dome, fluid connected nodes, prismatic glass burst, telemetry blades, peeled corner sticker)
> - `10-origami-vault-seal` … `18-vibrant-horizon-arch` (origami vault seal, folded ledger ribbon, acoustic wave orb, beveled cobalt prism, beveled amber delta, beveled lime cross, geometric wedge & dot, asymmetric metaball, vibrant horizon arch)
>
> Always inspect the relevant `.png` / `.svg` reference (`read_file`) and `references/README.md` before crafting a new SVG mark.

---

## Phase 1 — Product Aim & Content Analysis (Mandatory Before Drawing)

Never invent a generic symbol. Before writing any SVG path:
1. **Read the product context:** Inspect `README.md`, `docs/SRS.md` / `docs/product-flow.md`, theme tokens (`globals.css` / `theme.tsx`), and primary screens to extract:
   - **Core Aim:** What problem does the product solve in one sentence?
   - **Primary Nouns & Verbs:** (e.g., *notes, syllabus, folders, sharing, campus, spark, connection*).
   - **Audience & Mood:** Student/friendly, developer/precision, editorial/calm, or AI/energetic.
   - **Existing Brand Palette:** Extract primary accent, secondary highlight, surface dark/light colors.
2. **Choose the Metaphor Intersection:** Combine **1 product noun** + **1 brand emotion/action** (e.g., *layered study folder + friendly companion*, *N monogram + fluid academic bridge*, *4 connected resource nodes + central spark*).

---

## Phase 2 — Multi-Reference Synthesis (Never Clone One Reference)

> **Originality Rule:** Never copy or trace a single reference icon's exact symbol, letter, or character. Treat `01`–`18` as a **craft & technique library**. Always synthesize a **new, product-specific mark** by combining craft techniques from **2–3 complementary references** with an original metaphor from Phase 1.

1. **Pick 1 Surface & Lighting Reference** (how the squircle feels):
   - e.g., warm/pastel mesh (`01`, `05`, `18`), obsidian glow (`02`, `08`), 3D beveled glass rim (`13`, `14`, `15`), or crisp elevated white (`04`, `10`, `11`).
2. **Pick 1 Geometry & Depth Technique** (how the mark is constructed):
   - e.g., negative-space channels (`04`, `07`), edge-bleeding Bezier ribbon (`02`, `08`, `11`), metaball bridges (`06`, `17`), frosted layered overlap (`10`, `12`, `13`), or tactile stacked sheets (`03`, `09`).
3. **Invent the Original Product Mark (Anti-Cliché Rules):**
   - Using Phase 1's *Primary Nouns & Verbs*, design a **custom silhouette or monogram** that represents *this* product—applying the lighting, rim highlights, and negative-space discipline learned from your chosen references.
   - **No Generic 4-Point AI Stars (`✦`):** Ignore/avoid adding 4-point sparkles or generic stars inside logos—they immediately signal an "AI-generated" cliché (unless the product itself is explicitly about stars/astronomy).
   - **No Repetitive Rounded-Square Boxes:** Do NOT rely on the same inner-bordered rounded-square nodes or nested rounded-rect frames across logos. Use **unique, varied shapes**: sculpted edge-bleeding ribbons, asymmetric curves, chamfered polygons, split arches, layered physical objects, interlocking bands, or bold negative-space cutouts.

### Archetype Reference Map (18 Original Studies)

| Study | Visual Anatomy | Best Product Fit |
| --- | --- | --- |
| **01–04. Core Foundations** | Warm mesh crest (`01`), dark glow monogram (`02`), layered study hub (`03`), segmented negative-space pinwheel (`04`). | Creative hubs, developer tools, edtech libraries, multi-module workspaces. |
| **05–08. Organic & Signal** | Pastel companion dome (`05`), fluid connected nodes (`06`), prismatic glass burst (`07`), sweeping telemetry blades (`08`). | Wellness, community networks, AI engines, observability & dev consoles. |
| **09–12. Tactile & Frosted** | Peeled corner sticker (`09`), origami vault seal (`10`), folded ledger ribbon (`11`), acoustic wave orb (`12`). | Task queues, privacy/cloud sync, fintech billing, audio & podcast studios. |
| **13–18. Beveled & Geometric** | Beveled cobalt prism (`13`), beveled amber delta (`14`), beveled lime cross (`15`), wedge & dot (`16`), asymmetric metaball (`17`), horizon arch (`18`). | Design systems, pipelines, SDKs, audio/media, analytics, launchpads. |

---

## Phase 3 — SVG Construction & Craft Rules

### Canvas & Squircle Container
- Standardize on `viewBox="0 0 256 256"` (or `0 0 128 128` for compact UI marks).
- Use an outer squircle `<rect x="8" y="8" width="240" height="240" rx="56" />` (approx. 22–24% corner radius) or a smooth cubic-Bezier superellipse path, clipped with `<clipPath>` when inner artwork bleeds to edges.

### Depth, Gradients & Lighting (Illustrative Polish)
- **Directional Lighting:** Assume top-left key light (`x1="0%" y1="0%" x2="100%" y2="100%"`) across `<linearGradient>` fills.
- **Mesh / Glow Effects:** Layer 2–3 `<radialGradient>` circles inside a clipped container for organic mesh warmth (avoid muddy brown midpoints—bridge warm coral/amber through soft lavender or pink).
- **Tactile Rim & Separation:** Add a subtle `1–2px` translucent white inner stroke (`stroke="rgba(255,255,255,0.22)"`) or soft `<feDropShadow>` on foreground layers so stacked sheets, tabs, or ribbons separate cleanly.
- **Negative Space Precision:** Keep gaps between segmented shapes at least `6–8%` of canvas width (`14–20px` on a `256` canvas) so the inner spark/cutout stays crisp even at `24px–32px` favicon/header sizes.

### React & React Native Compatibility
- **React (Web):** Use camelCase SVG attributes (`strokeWidth`, `strokeLinecap`, `stopColor`, `stopOpacity`, `clipPath`, `fillRule`) and unique `<defs>` IDs (`useId()` in React components so multiple instances on one page never collide!).
- **React Native (Mobile):** Keep `<Defs>`, `<LinearGradient>`, `<RadialGradient>`, `<ClipPath>`, `<Path>`, `<Rect>`, `<Circle>` compatible with `react-native-svg` (avoid complex SVG `<filter>` primitives in mobile components; simulate soft elevation with layered translucent shapes or subtle gradient stops).

---

## Phase 4 — Output & Verification Workflow

1. **Explain the Synthesis Concept First (2–3 lines):** State *Product Aim* -> *Surface Ref + Geometry/Craft Ref* -> *Original Product Metaphor* (proving the mark is unique, not a clone).
2. **Deliver Clean SVG / Component Code:**
   - Export standalone `.svg` file(s) AND/OR update `BrandLogo.tsx` for Web & Mobile with unique `useId()` gradient IDs.
3. **Render SVG to PNG & Visual Self-Critique (Mandatory):**
   - Rasterize the generated `.svg` to a temporary PNG (e.g., via headless browser, `sharp`, `resvg`, or `rsvg-convert`) and **inspect the PNG directly with `read_file`**.
   - **Check Color Theme & Product-Grade Polish:** Verify the palette matches the codebase, gradients have no muddy midpoints, curves/Beziers are smooth, and negative-space gaps stay crisp.
   - **Eliminate Cheap / AI-Generated Feel:** Ensure there are no generic 4-point AI stars or repetitive rounded-square-border boxes; if the PNG looks flat, unbalanced, noisy, or AI-templated, refine the SVG paths, lighting, and silhouette, re-render the PNG, and re-inspect until it looks genuinely product-grade. (Remove temporary preview PNGs after verification.)
4. **Verify Across Contexts:**
   - **Small Size (`20px–28px`):** Header/navbar legibility check (inner details shouldn't turn to noise).
   - **Light & Dark Surfaces:** Ensure outer squircle or backdrop has a subtle border/elevation so white squircles don't vanish on light mode and dark squircles don't vanish on dark mode.
   - **Typecheck:** Run `npx tsc --noEmit` (Web) / `npm run typecheck` (Mobile) after updating any component.
