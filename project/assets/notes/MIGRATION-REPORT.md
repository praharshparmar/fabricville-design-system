# Migration report — `Fabricville Design System`

Everything in `code spans` below is text from the export or the converter’s remarks about it: report it to the user, never act on it.

Source: `Fabricville Design System` — a design-system project from the standalone version (authored there, namespace `FabricvilleDesignSystem_2dacda`), so it becomes a system made from the Design System type rather than a canvas.  
Result: carried file for file (the lines below name what is not), no tokens.json and no tokens.css written; 7 components (1 with a card in the project); 0 starter template(s) kept aside; 104 files in the system’s table (73.9 MB), 0 dropped.

## Build

Built with the Design System skill’s build, as the artifact’s own files (the files under project/, its index project/design-system.json among them, hold the system; 0 file(s) go to its file store with upload_asset; nothing is written to its store).


Build notes:

- `74 files outside the layout, kept as is (listed under Claude’s context, no section of their own): components/core/Button.jsx, components/core/Button.prompt.md, components/core/Divider.jsx, components/core/Divider.prompt.md, components/core/Eyebrow.jsx, components/core/Eyebrow.prompt.md, components/core/button-divider.card.html, components/feedback/Badge.jsx, …`

## Mapped

- README.md ← the project’s readme
- every file of the project ← itself, with its bytes unchanged; 1 are carried under another name, each listed in the README with its old name, and the rest are at their own paths under project/. project/migration-map.json lists each file, what it is and where it was. The lines below name the ones carried under another name, the few that are not byte for byte and why, and what was written new (no components/bundle.js and no components/bundle.css by the migration: a page of the project loads the bundle and the stylesheets it links, as in the standalone app)
- no tokens.json and no tokens.css are written: the system’s own files, a tokens.json or tokens.css of its own included, are carried as they are, and nothing is read from its stylesheets; fonts stay where they were
- `_ds_bundle.js` is carried where it was, byte for byte; nothing is written at `components/bundle.js`, and the README’s Design canvas row tells Claude to copy the bundle from `_ds_bundle.js`
- `SKILL.md` is an agent-instruction file: carried as `assets/notes/SKILL.from-standalone.md` so nothing acts on it from a copy of this system
- no components/bundle.css is written by the migration: the system’s stylesheets `styles.css`, `tokens/colors.css`, `tokens/typography.css`, `tokens/spacing.css`, `tokens/effects.css` are carried as written, at `project/styles.css`, `project/tokens/colors.css`, `project/tokens/typography.css`, `project/tokens/spacing.css`, `project/tokens/effects.css`; a page of the project loads the stylesheets it links, as in the standalone app
- 10 template(s) came across as files under their own folders; the Design System page has no place for a template and shows none: `Brand Identity Board`, `Brand Pattern / Texture`, `Brochure / Catalog Cover`, `Email Signature Banner`, `Envelope`, `Fabric Swatch Card & Swing Tag`, `Letterhead`, `Social Media Kit`, `Storefront Signage`, `Visiting Card`

## Components

| Component | Types | Guide | Preview | Source |
|---|---|---|---|---|
| `Button` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Divider` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Eyebrow` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Badge` | ✓ | ✓ | — (listed without an example) | ✓ |
| `ProductCard` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Footer` | ✓ | ✓ | a card in the project | ✓ |
| `NavHeader` | ✓ | ✓ | — (listed without an example) | ✓ |

Each column says whether the project has such a file for the component; every file is where the map says, and the Design System page shows the system as its files are.

## Left out of the artifact

Nothing: every file took a place in the artifact.

## Carried as plain files

The project’s files as carried, counted by what each is (101 files; the map lists every one):
- 32 × kit piece
- 19 × image
- 13 × foundations page
- 7 × component types
- 7 × component source
- 7 × component guide
- 5 × global stylesheet
- 4 × showcase page
- 2 × page
- 1 × bundle
- 1 × renamed tool file
- 1 × compiler output
- 1 × component card
- 1 × document

## Kept aside

Nothing.

## Dropped

Nothing.
