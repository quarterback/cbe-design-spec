# AAR: CBE design spec 0.1.0

Dec. 17, 2026 · `main`

## Why

This repo packages CBE's brand, writing and accessibility rules so developers and the AI tools they build with can apply them to the CBE Hub. The spec uses Public Sans for everything. It's free, it reads well at small sizes and it covers the accented letters Spanish needs.

## What shipped

- `tokens/tokens.json` holds every value in the W3C Design Tokens format: the seven brand colors from page 9 of the CBE brand guide, support colors for text, lines, fields, success, warning and error, dark mode colors, the type scale, spacing, corner radii and target sizes.
- `theme/cbe-theme.css` sets the standard shadcn variable names (`--primary`, `--card`, `--ring`, `--sidebar` and the rest) to CBE values in light and dark mode, sets Public Sans and the heading scale, draws a 3 px Big Energy focus ring and turns motion off when the device asks for reduced motion. Its selectors are `html:root` and `html.dark`, so it outranks a shadcn project's own `:root` and `.dark` blocks wherever it's imported.
- `theme/hub-staging.css` covers the Hub build's own variable names. The build uses `--brand`, `--orange`, `--muted` and `--muted-2` as its own names, with `--muted` as a text color. The file keeps those meanings in CBE colors. It also raises `--muted-2` from 3.4 to 1 contrast to 5.3 to 1.
- `fonts/` holds Public Sans variable fonts, normal and italic, Latin and extended Latin, from Fontsource 5.3.1, with the SIL Open Font License, plus a `next/font` example.
- A Tailwind v4 `@theme` block and a v3 preset add the font, type scale and brand colors as classes.
- `AGENTS.md` covers setup, color, type, layout, listings and events, writing and WCAG 2.2 AA. The layout section lists generic patterns to avoid and what to build in their place. `npm run sync` copies it into `skills/cbe-brand/SKILL.md`, `.cursor/rules/cbe-brand.mdc` and `CLAUDE.md`.
- `examples/components/` has React components for a page heading, a program list as rows, resource details, event details with an .ics "Add to calendar" link, a form field with announced errors and Next.js page metadata with sharing tags, plus AP style date and time helpers.
- `examples/preview.html` shows the spec applied: header, program rows, resource and event details, a form with an error and the color swatches, with a dark mode switch.
- `docs/checklist.md` is the sign-off list, grouped as functionality, accessibility, usability, brand and writing, and staging.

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

## Copy pass

- Checked README, AGENTS.md, the checklist, the preview page and the component text against the 18F Content Guide and Microsoft's UI writing rules.
- Sign up buttons now read "Sign up," with a line naming the site where the family finishes. The earlier example, "Sign up on Brightpath's site," broke the one to three word rule for buttons.
- "Log in" is now "Sign in," and AGENTS.md says to use "sign in," "sign out" and "sign up."
- Rewrote the README's opening fragment, removed filler, turned the record's bold labels into sentences and made the AGENTS.md writing rules imperative.
