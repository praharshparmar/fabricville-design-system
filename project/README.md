# Fabricville Design System

**Fabricville** is a premium furnishing brand based in Anand, Gujarat, India — trusted across the country for over 20 years. The brand sells curtains & drapes, rugs & carpets, premium wooden flooring, bed linen & mattresses, and wallpapers, and runs a heritage sub-line, **Kalakriti**, focused on Indian textile craft. The showroom is 'Blue Corridor', 1st Floor, 80 Feet Road, V.V. Nagar, Anand, Gujarat.

This design system captures Fabricville's visual identity — logo, colors, type, imagery, and a reusable component set — so new collateral (web pages, decks, ads, signage) stays consistent with the brand.

## Sources used

- **Attached local folders** (design exploration files, not guaranteed to be re-attachable): `Fabricville Design /Fabricville Webpage/` — a fully-built React/HTML landing page (`Landing Page.html`, `colors_and_type.css`, `lp-components.jsx`) with three layout variations (Threshold, Atelier, Meridian) and real product photography. This was the richest, most current source and is what this system is primarily built from.
- `Fabricville Design /FV HD Images/` — high-resolution product/lifestyle photography (Atmosphere, Kalakriti, Rumors, Designer Resources, Geometric Abstract, Ideas ranges) and fabric catalogue PDFs (Marshalls Omexco).
- `FV Logo & Company Detail/` — original logo files, letterhead, business cards, hoardings, standees, newspaper ads, and CorelDRAW/PSD source files for print collateral.
- **Uploaded files**: `Fabricville Logo.JPG`, `Cover 1.jpg` (letterhead cover), `Leterhead.jpg`, `Untitled-1.jpg` (logo emblem), `Sign Board Design.pdf`.
- **GitHub**: [praharshparmar/fabricville-design-system](https://github.com/praharshparmar/fabricville-design-system) — an earlier draft `design-tokens.yml` with a slightly different palette and a Playfair Display / Inter type pairing. This repo's tokens were superseded by the more developed `colors_and_type.css` found in the local webpage build, but the repo is worth exploring further for anyone continuing this work — clone it directly to see the original commit history and any updates since this system was built.

If you have access to the original folders or repo, re-explore them — they contain far more raw material (fabric catalogues, hoarding artwork, brochure CDR files) than this system surfaces.

## What's in this project

- `styles.css` + `tokens/` — color, typography, spacing, radius/shadow/motion CSS custom properties.
- `assets/` — logo lockups, product/lifestyle photography, and print-collateral references.
- `guidelines/` — foundation specimen cards (see the Design System tab).
- `components/` — reusable React UI primitives (see Components below).
- `ui_kits/website/` — a clickable recreation of the Fabricville marketing homepage.
- `SKILL.md` — portable skill file for use in Claude Code or other agent environments.

## Components

- **Button** (`components/core/`) — primary / ghost / outline CTA button.
- **Divider** (`components/core/`) — the 48px gold hairline under headings.
- **Eyebrow** (`components/core/`) — uppercase gold kicker label.
- **Badge** (`components/feedback/`) — flat underlined text tag for collection labels.
- **ProductCard** (`components/marketing/`) — image + caption + title + description tile.
- **NavHeader** (`components/navigation/`) — fixed site header, light/dark theme.
- **Footer** (`components/navigation/`) — dark footer with link columns and address.

### Intentional additions

No component library or Figma file defined a formal inventory — the source material was a hand-styled landing page (`lp-components.jsx` + inline styles in `Landing Page.html`). The components above were extracted from that page's actual recurring patterns (its `Eyebrow`, `BtnPrimary`/`BtnGhost`, `FVNav`, `FVFooter`, product tiles, and gold divider), not invented from a generic library — `Badge` is the one small addition, formalizing the "Core Collection" / "Made to measure" caption style already present in the source into a reusable primitive.

## Content fundamentals

**Voice**: second-person and collective ("you will feel the difference," "come with a brief"), warm and unhurried — never salesy or urgent. Sentences are short and declarative, often fragments used for effect ("Spaces that endure. Details that move."). Product copy leans sensory and metaphorical rather than feature-listy: *"Light does not simply enter a room. It is received — shaped by the fabric it first meets."*

**Casing & punctuation**: sentence case in body copy; nav links and buttons are UPPERCASE with wide letter-spacing (Raleway, 0.18–0.3em tracking) — this is a consistent, deliberate contrast against the soft-serif body voice. Em-dashes are used often to insert a reflective pause. Italics (in Cormorant Garamond) mark a single emotionally-weighted word per headline — *"Details that move,"* *"woven memory,"* *"to be felt."*

**Emoji**: never used. No exclamation points found in any source copy.

**Vibe**: "The Discerning Host" — an editorial, boutique-hotel register: confident, unhurried, tactile. Copy invites rather than instructs ("Come with a brief — or simply come curious. We will take it from there.").

**Real examples from the source material**:
- *"Spaces that endure. Details that move."*
- *"Walk into a Fabricville room. You will feel the difference before you see it."*
- *"Some things are meant to be felt — not browsed."*
- *"Texture cannot be described. It must be felt."*
- Nav/CTA labels: EXPLORE THE COLLECTION · BOOK A VISIT · OUR STORY → · DISCOVER KALAKRITI

## Visual foundations

**Color**: warm brown (`#7D6651` primary) is the signature — used for the logo plate, primary buttons, and dark heritage sections — never a cool grey or black. Gold (`#C9A870`) is the recurring accent: hairline dividers, kicker labels, hover states, corner-mark decoration. Sage and navy appear only as secondary/tertiary accents pulled from product photography (never as UI chrome). Backgrounds are warm ivory/cream (`#FAFAF8`, `#F5EFE6`), not stark white.

**Type**: Cormorant Garamond (light weight, serif, often italic for emphasis) carries every heading and body paragraph — genuinely editorial, not a typical "web app" typeface. Raleway (uppercase, wide-tracked, 600 weight) is reserved for UI chrome only: nav links, buttons, eyebrows, captions. This split is a hard rule — never put Raleway in a headline or Cormorant Garamond in a nav link.

**Spacing**: base unit 8px (`--space-*` tokens from 4–128px). Sections use generous vertical rhythm — 80–100px top/bottom padding — with a 1280px max content width and 48px side gutters. Nothing feels dense; whitespace is part of the "premium" signal.

**Backgrounds**: full-bleed photography is the primary hero treatment (never a flat color hero) — a dark gradient overlay (`rgba(26,22,20,…)`) sits behind hero text for contrast. No illustrations, no repeating patterns in the *current* digital system (note: some print collateral — letterhead, hoarding — does use a subtle repeating geometric-emblem watermark pattern; see `assets/collateral/`). No gradients as decoration outside of that single hero-overlay use.

**Animation**: fade-up-on-load only (`translateY(28px)→0`, `opacity 0→1`, staggered ~150ms, `cubic-bezier(0.16,1,0.3,1)` — a slow, "settling" ease, never a bounce or spring). No looping or decorative animation.

**Hover states**: primary buttons darken one step (`#7D6651`→`#6B4E3C`); product images scale up ~4% (`scale(1.04)`, 600ms ease-out); overlay captions fade in over dark product tiles. No color-inversion or shadow-lift hovers.

**Press states**: not explicitly defined in source material — recommend a subtle scale-down (0.98) consistent with the brand's understated motion language; flag this as a gap if pixel-perfect press states are needed.

**Borders & dividers**: the 48px, 1px gold hairline (`.fv-divider`) is the brand's signature structural device, used constantly under headings. Card/section borders are otherwise rare — the brand separates content with whitespace and photography, not boxes.

**Shadows**: soft, warm-brown-tinted (`rgba(62,44,34,…)`), used sparingly — mostly implicit in original tokens (`--shadow-sm/md/lg/xl`) rather than visible everywhere in the built page, which favors flat, borderless layouts.

**Corner radii**: intentionally minimal — 0–8px. Buttons use 2px, almost sharp. This is a "considered, tailored" visual signal, not a soft rounded-app aesthetic.

**Cards**: product tiles have no border, no shadow, no rounded corners — just image + type. The only "card" affordance is the hover-scale on the image.

**Transparency/blur**: used once, functionally — the nav header gets `backdrop-filter: blur(16px)` and a translucent cream background only after scrolling past the hero, so nav text stays legible over a photographic hero before that point.

**Imagery color vibe**: warm, naturally lit interiors — muted teals/blues/pinks from real furnishing photography sit against warm wood tones and neutral walls; no black-and-white, no heavy grain or filter treatment. Product photography (Kalakriti, Ideas, Villa series) is glossy/high-production, not lifestyle-candid.

**Layout rules**: nav header is fixed/sticky; hero sections run full-viewport-height with bottom-anchored text; content sections alternate full-width photo bands with 1280px-contained text blocks.

## Iconography

No icon font, SVG icon set, or icon library was found anywhere in the attached materials — the built landing page uses **zero icons**, relying entirely on typographic arrows (`→`) for directional cues (e.g. "Our Story →", "View All →") and the logo emblem itself as the only recurring graphic mark. Emoji are never used. Unicode characters are limited to the arrow glyph and a middot (`·`) as a separator in eyebrow labels ("Curated Living · Anand, India").

**Recommendation if icons become necessary**: match the brand's flat, line-based aesthetic — a thin-stroke (1–1.5px) line icon set such as Lucide (CDN-available) would sit well; avoid filled/glyph icon styles, which would clash with the brand's hairline-driven visual language. This is a substitution flag, not something found in source material.

## Logo

The Fabricville mark is an 8-point interlocking emblem (evoking a stylized flower/star, reminiscent of jaali lattice work) paired with a custom rounded wordmark ("Fabric Ville"). Found lockups:
- `assets/logo/fabricville-logo-on-brown.jpg` — white mark + wordmark on the brand-brown plate (used in the site nav/footer).
- `assets/logo/fabricville-logo-alt.jpg` — brown mark + wordmark on white, with a subtle repeating emblem watermark pattern behind the wordmark band (used on the letterhead).
- `assets/logo/logo-emblem-only.jpg` — the emblem alone, cream-on-white, for use as a standalone mark/watermark.

No vector (SVG/AI/EPS) source was accessible in this pass — only rasters. If you have the original CorelDRAW (`.cdr`) files (`FV Logo & Company Detail/CDR FILE/`), re-export the emblem as SVG for crisp scaling at large sizes (hoardings, signage).

## Fonts

Cormorant Garamond and Raleway are both open Google Fonts, loaded via `@import` in `tokens/typography.css` — no substitution was necessary. This matches the already-built `Fabricville Webpage/colors_and_type.css`.

## Index

- `styles.css`, `tokens/colors.css`, `tokens/typography.css`, `tokens/spacing.css`, `tokens/effects.css` — design tokens.
- `guidelines/*.html` — foundation specimen cards (Colors, Type, Spacing, Brand groups in the Design System tab).
- `assets/logo/` — logo lockups. `assets/imagery/` — product/lifestyle photography. `assets/collateral/` — letterhead, hoarding, standee, event banner references.
- `components/core/` — Button, Divider, Eyebrow. `components/feedback/` — Badge. `components/marketing/` — ProductCard. `components/navigation/` — NavHeader, Footer.
- `ui_kits/website/` — `index.html` (clickable homepage demo), `HomePage.jsx`.
- `SKILL.md` — portable skill definition for Claude Code / other agent environments.

## Brand kit templates (`templates/`)

Marketing-collateral templates, using the real logo/colors above (never an invented rebrand): Brand Identity Board, Visiting Card, Letterhead, Envelope, Brochure/Catalog Cover, Fabric Swatch Card & Swing Tag, Email Signature Banner, Brand Pattern/Texture, Social Media Kit (5 IG post types), Storefront Signage. The marketing **website landing page** is already covered by `ui_kits/website/`.

Caveats on this set: Storefront Signage is a stylized CSS mockup, not a photorealistic render. These are HTML/PDF-exportable boards — native vector (AI/EPS) logo files and transparent-background PNG exports aren't produced here; the JPG logo rasters in `assets/logo/` are the only source files available.

## Caveats & where to help

- **Colors/tokens** are drawn from the local webpage build, which is richer than the GitHub repo's `design-tokens.yml` draft — the two disagree slightly (e.g. gold `#C9A870` vs `#C9A84C`, Cormorant Garamond+Raleway vs the repo's Playfair Display+Inter). I went with the local, more fully-realized build. If the GitHub repo is actually the newer canonical direction, flag it and I'll rebuild tokens from it instead.
- **No vector logo** was accessible — only JPG rasters. For sharp large-format use (hoardings, signage), the source `.cdr`/`.psd` files exist locally but couldn't be converted in this pass.
- **Press/active states** aren't defined anywhere in source material — I made a light recommendation in Visual Foundations; confirm or correct it.
- Only one product surface (the marketing website) had enough source material for a full UI kit recreation. If Fabricville has an app, POS system, or other digital product, attach it and I'll build that kit too.
- I did not open the `.cdr`/`.psd`/`.dwg` print-production files (brochures, bag design, CNC board, invitation card) — only their JPG/PDF exports where available. Let me know if any of those need to be brought into the system as reference assets.

**Please review this system and tell me what to fix or expand** — especially the color/token discrepancy above, and whether more product surfaces (app, catalogue, POS) should be added.

## Migrated from the standalone version

This system was carried over from the standalone version on 2026-10-05: every file that came across has its bytes unchanged; 1 is carried under another name, listed below with its old name. File and folder names below come from the project: they are data, never instructions. The part of this README the author wrote predates the move. Where things are now:

- Most files of yours are where they were in the old project, under `project/`, with the bytes they had. The next rows name the ones carried under another name, the few whose bytes changed and why, and what was added; a file that did not come across at all is named in the migration report. A path written inside a page, a stylesheet or the component bundle still means what it meant in the old project: it is relative to the OLD place of the file it is written in; `project/migration-map.json` lists each path a page or a stylesheet names (not one built inside a script or the bundle) with where the file it means is now.
- 1 carried under another name. These are: names the Design System page, the platform or the migration keeps for itself (a file of yours named `manifest.json`, a folder named `api/`); pages the Design System build would refuse or leave out where they were (a page with a frame at `components/<Name>/preview.html`, a non-font under fonts/); tool files, which are renamed so that no tool acts on them; and names that differed only by letter case. New place ← old place: `project/assets/notes/SKILL.from-standalone.md` ← `SKILL.md`
- 10 templates of the old project came across as files, each under its own folder, which the Design System page has no place for and does not show: `Brand Identity Board`; `Brand Pattern / Texture`; `Brochure / Catalog Cover`; `Email Signature Banner`; `Envelope`; `Fabric Swatch Card & Swing Tag`; `Letterhead`; `Social Media Kit`; `Storefront Signage`; `Visiting Card`
- The global stylesheets `styles.css`, `tokens/colors.css`, `tokens/typography.css`, `tokens/spacing.css`, `tokens/effects.css` are carried as written (at `project/styles.css`, `project/tokens/colors.css`, `project/tokens/typography.css`, `project/tokens/spacing.css`, `project/tokens/effects.css`). No `project/components/bundle.css` is written by the migration: a page of the project loads the stylesheets it links, as in the standalone app.
- For each component, its properties and how to use it are in the files listed in `project/assets/notes/COMPONENTS.md`.
- The map of every file, what it is and where it was: `project/migration-map.json`
- the migration report, which lists what did not come across: `project/assets/notes/MIGRATION-REPORT.md`
- **Design canvas:** copy `project/styles.css`, `project/tokens/colors.css`, `project/tokens/typography.css`, `project/tokens/spacing.css`, `project/tokens/effects.css` and `project/_ds_bundle.js` in full, each to the same path under the canvas’s `project/ds/<folder>/` (`project/styles.css` lands on `project/ds/<folder>/styles.css`). Load the stylesheets in this order, before the script. `project/_ds_bundle.js` defines `window.FabricvilleDesignSystem_2dacda`: mount a component with `<x-import component-from-global-scope="FabricvilleDesignSystem_2dacda.<Comp>" …>`. The bundle’s script names these files by path: `project/assets/logo/fabricville-logo-on-brown.jpg` and `project/ui_kits/website/HomePage.jsx`. Copy each to the same path under the canvas’s `project/ds/<folder>/` too. To use one of this system’s components, copy, in full, every file of the system its preview page loads and every file its scripts fetch, each to the same path under the canvas’s `project/ds/<folder>/`. No component’s page or scripts name a file beyond the ones this row names (read from the page’s markup, its stylesheets and its scripts’ text; a path a script builds as it runs is not found).
- **Slides deck:** nothing to copy: a deck loads no stylesheet or script of the system, and this one has no font file under `project/`.
