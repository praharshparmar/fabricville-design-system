---
name: fabricville-design
description: Use this skill to generate well-branded interfaces and assets for Fabricville, a premium furnishing brand from Anand, Gujarat, India — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
trigger-phrase: "use Fabricville design system"
---

**Trigger phrase:** "use Fabricville design system" — when a request contains this phrase, treat it as an explicit instruction to apply everything below to whatever is being generated (documents, decks, mocks, code), not just as a hint.

On trigger, before producing output:
1. **Brand identity retrieval** — load the logo from `assets/logo/` (use `fabricville-logo-on-brown.jpg` on dark/brand-brown surfaces, `fabricville-logo-alt.jpg` on white, `logo-emblem-only.jpg` as a standalone mark/watermark) and apply the full theme from `styles.css`/`tokens/` (colors, type, spacing, radii, shadows).
2. **Read README.md** in this skill folder for brand context, content voice, and visual foundations — apply its rules (color usage, Cormorant Garamond for display/body, Raleway for uppercase UI labels, minimal corner radii, gold hairline dividers) to whatever is being built.
3. **Scope** — apply consistently across the full output: every document, slide, screen, or file generated in the same request.
4. **Quality bar** — outputs should be polished and unambiguous: correct logo lockup for the background it sits on, no invented colors/fonts outside the token set, no invented icons (see README's Iconography section), copy that matches the brand voice.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without other guidance, ask what they want to build, ask a few clarifying questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
