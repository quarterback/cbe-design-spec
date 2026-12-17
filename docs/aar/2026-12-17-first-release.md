# AAR: CBE design spec 0.1.0

Dec. 17, 2026 · `main`

## Why

CBE's brand, writing and accessibility rules, packaged so developers and the AI tools they build with can apply them to the CBE Hub. The spec uses Public Sans for everything: it's free, it reads well at small sizes and it covers the accented letters Spanish needs.

## What shipped

- **Tokens.** `tokens/tokens.json` holds every value in the W3C Design Tokens format: the seven brand colors from page 9 of the CBE brand guide, support colors for text, lines, fields, success, warning and error, dark mode colors, the type scale, spacing, corner radii and target sizes.
- **Theme.** `theme/cbe-theme.css` sets the standard shadcn variable names (`--primary`, `--card`, `--ring`, `--sidebar` and the rest) to CBE values in light and dark mode, sets Public Sans and the heading scale, draws a 3 px Big Energy focus ring and turns motion off when the device asks for reduced motion. Its selectors are `html:root` and `html.dark`, so it outranks a shadcn project's own `:root` and `.dark` blocks wherever it's imported.
- **Staging adapter.** The Hub build uses `--brand`, `--orange`, `--muted` and `--muted-2` as its own names, with `--muted` as a text color. `theme/hub-staging.css` keeps those meanings in CBE colors. It also raises `--muted-2` from 3.4 to 1 contrast to 5.3 to 1.
- **Fonts.** Public Sans variable fonts, normal and italic, Latin and extended Latin, from Fontsource 5.3.1, with the SIL Open Font License, plus a `next/font` example.
- **Tailwind.** A v4 `@theme` block and a v3 preset add the font, type scale and brand colors as classes.
- **Rules.** `AGENTS.md` covers setup, color with allowed text pairs, type, a table of generic patterns to avoid with what to do instead, what a resource and event page must show, writing (18F, AP style, Microsoft UI writing) and WCAG 2.2 AA. `npm run sync` copies it into `skills/cbe-brand/SKILL.md`, `.cursor/rules/cbe-brand.mdc` and `CLAUDE.md`.
- **Examples.** React components for a page heading, a program list as rows, resource details, event details with an .ics "Add to calendar" link, a form field with announced errors and Next.js page metadata with sharing tags, plus AP style date and time helpers.
- **Preview.** `examples/preview.html` shows the spec applied: header, program rows, resource and event details, a form with an error and the color swatches, with a dark mode switch.
- **Checklist.** `docs/checklist.md` is the sign-off list, grouped as functionality, accessibility, usability, brand and writing, and staging.

## Checks

- `npm run check`: all 29 text and background pairs pass WCAG 2.2 AA, and the rule copies match `AGENTS.md`.
- axe 4 (WCAG 2.0 to 2.2 A and AA plus best practices) on the preview: no violations at 1280 and 390 px, light and dark.
- No sideways scrolling at 1280 or 390 px.
- A test page loading the theme before a shadcn-style `:root` and `.dark` block confirmed the CBE values win in both modes.
- The example components compile with esbuild. The AP style helpers return "Friday, Dec. 18, 2026," "11 a.m. to 3 p.m." and "10 a.m. to noon," and the .ics output carries Pacific times.
- Prosekeep, public service profile: 0 findings on README, AGENTS.md and the checklist. Long sentences flagged by plain-language-default were split.

## Fixed during the run

- Dark mode status text failed contrast on the first axe run. Success and warning text now use Futures and Big Energy in dark mode, which pass on dark surfaces.
- A global 68 character cap on list items cut the program row dividers short. The cap now applies to paragraphs only.
- The setup steps had the theme loading before shadcn's own variables, which would have let the defaults win. The selector change above fixed it.

## Open

- The example components assume shadcn's variable names and Tailwind. They haven't been run inside the Hub's own codebase yet.
