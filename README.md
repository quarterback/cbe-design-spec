# CBE design spec

The Center for Black Excellence (CBE) brand in a form developers can drop into a website. It covers the colors, the typeface, the rules for layout, writing and accessibility, and the checklist CBE uses to sign off on a release.

It's built for sites that use shadcn/ui and Tailwind CSS, like the CBE Hub. Any site that uses CSS variables can use it too.

## What's in it

| Folder or file | What it does |
| --- | --- |
| `theme/cbe-theme.css` | Sets the standard shadcn color names (`--primary`, `--card`, `--ring` and the rest) to CBE colors, in light and dark mode, and sets the base type. |
| `theme/fonts.css` and `fonts/` | Public Sans, self-hosted, with italics and extended Latin for Spanish and other accented languages. Free under the SIL Open Font License. |
| `theme/hub-staging.css` | Settings for the variable names the current Hub build uses on its own. Delete it once the build uses the standard names. |
| `theme/tailwind-v4.css` and `theme/tailwind-v3.preset.cjs` | The font, type scale and brand colors as Tailwind classes, such as `bg-royalty` and `text-cbe-section`. |
| `tokens/tokens.json` | Every value in one file, in the W3C Design Tokens format. |
| `AGENTS.md` | The brand rules: color, type, layout, listings, writing and accessibility. |
| `skills/cbe-brand/SKILL.md`, `.cursor/rules/cbe-brand.mdc`, `CLAUDE.md` | The same rules in the formats AI coding tools read. |
| `examples/components/` | React components for a page heading, a list of programs, resource details, event details with "Add to calendar," a form field and page metadata with sharing tags. |
| `examples/preview.html` | One page that shows the spec applied. Open it in a browser. |
| `docs/checklist.md` | The sign-off checklist for each release. |
| `assets/` | The CBE logo for black backgrounds and the sunburst icon. |

## Set it up

1. Copy this repo's `theme`, `fonts`, `tokens` and `examples` folders into your project, for example under `cbe-design-spec/`.
2. Copy the `fonts` folder into `public/fonts`. Or, on Next.js, load Public Sans with `next/font` as shown in `examples/next-font.ts` and skip `theme/fonts.css`.
3. Add these imports at the top of your global CSS. The theme's selectors outrank the `:root` and `.dark` blocks that shadcn projects already have. That means the theme takes effect wherever the imports sit.

   ```css
   @import "./cbe-design-spec/theme/fonts.css";
   @import "./cbe-design-spec/theme/cbe-theme.css";
   @import "./cbe-design-spec/theme/hub-staging.css";
   @import "./cbe-design-spec/theme/tailwind-v4.css";
   ```

   On Tailwind v3, use the preset in `theme/tailwind-v3.preset.cjs` in place of the last line.
4. Remove other font imports, such as Inter, from your layout.
5. Copy `AGENTS.md` to the root of your project, or add its contents to the `AGENTS.md` you already have. For Claude Code, also copy `CLAUDE.md`. For Cursor, copy `.cursor/rules/cbe-brand.mdc`. For tools that use skills, copy `skills/cbe-brand`.
6. Open your site and check it against `docs/checklist.md`.

Because the theme sets the variable names your components already use, most of the site changes with steps 1 to 4 and no component edits. The rules file does the rest: your AI tools read it on every task, so new work follows the brand from the start.

## Colors

| Color | Hex | Text on it |
| --- | --- | --- |
| Royalty | `#5F3290` | White |
| Black | `#000000` | White |
| Joy | `#FDB813` | Black |
| Big Energy | `#EE6225` | Black |
| Excellence | `#FFD700` | Black |
| Futures | `#2FB14A` | Black |
| Accent | `#A9C538` | Black |

Colors come from page 9 of the CBE Logo and Brand Identity Guidelines. Royalty is the main color for buttons and links. Big Energy draws the focus ring.

## Type

Public Sans carries everything, headings included. It's free, it was built for readable public service websites, and it covers the accented letters Spanish needs. The scale runs 13, 14, 16, 18, 22, 30 and 40 px, and body text never goes below 16 px.

## Checks

```sh
npm run check
```

This tests every text and background pair the rules allow against WCAG 2.2 AA, in light and dark mode, and confirms the copies of the rules match `AGENTS.md`. After editing `AGENTS.md`, run `npm run sync` to update the copies.

## License

The code is under the MIT License. Public Sans is under the SIL Open Font License, in `fonts/OFL.txt`. The CBE name, logo and colors belong to the Center for Black Excellence.
