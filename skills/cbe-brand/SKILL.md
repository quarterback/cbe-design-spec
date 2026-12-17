---
name: cbe-brand
description: Apply CBE's brand, writing and accessibility rules when building or changing any page, component, style or copy on a Center for Black Excellence site.
---

# CBE brand rules

These rules apply to every page, component, style and line of copy on Center for Black Excellence (CBE) sites. Read them before you change anything a visitor sees. They are written for the people and the AI coding tools working on the CBE Hub.

The values here come from the CBE Logo and Brand Identity Guidelines and from `tokens/tokens.json` in the CBE design spec. When a rule and an existing page disagree, follow the rule.

## Setup

The site loads three files from the design spec, in this order, after its own global CSS:

1. `theme/fonts.css`, or Public Sans through `next/font` (see `examples/next-font.ts`)
2. `theme/cbe-theme.css`
3. `theme/hub-staging.css`, only while the build still uses `--brand`, `--orange`, `--muted` and `--muted-2` as its own names

Use the theme's variables and Tailwind classes. Don't write brand colors as raw hex values in components.

## Color

| Color | Hex | Use it for | Text on it |
| --- | --- | --- | --- |
| Royalty | `#5F3290` | Main buttons, links, selected states | White only (9 to 1) |
| Black | `#000000` | Text, header, footer | White |
| Joy | `#FDB813` | Highlights, the sunburst | Black only (12 to 1) |
| Big Energy | `#EE6225` | Focus ring, small accents | Black only (6.4 to 1). White fails at 3.3 to 1. |
| Excellence | `#FFD700` | Small accents | Black only |
| Futures | `#2FB14A` | Success fills | Black only. White fails at 2.8 to 1. |
| Accent | `#A9C538` | Category marks | Black only |

- Give each screen one main action, in Royalty with white text.
- For words that show success or a warning on white, use `--cbe-success-text` (`#1D6B2D`) or `--cbe-warning-text` (`#A8400F`). Futures and Big Energy are too light for text.
- Never show status by color alone. Pair the color with a word: "Open," "Full," "Waitlist."
- Use only the pairs in the table and the support colors in `tokens/tokens.json`. Dark mode uses the values in `theme/cbe-theme.css`. `npm run check` tests every pair.

## Type

- Public Sans for everything, headings included. No other font families. No display or script faces.
- Sizes come from the scale: caption 13 px, small 14, body 16, title 18, section 22, page 30, display 40 (home page heading only).
- Body text is never smaller than 16 px. Lines of body text stop at about 68 characters.
- Headings use weight 800 for H1 and H2 and 700 for H3 and H4.
- Sentence case everywhere: headings, buttons, labels, menus, tabs. No all-caps text and no letter-spaced labels.
- Don't set one word of a heading in a different color, weight or style for emphasis.

## Layout and components

Each pattern in the first column is a common default that makes a site look generic. The second column says what to build in its place.

| Avoid | Build this instead |
| --- | --- |
| A small label or pill above a heading | Let the heading say it. Put context in the sentence under the heading. |
| A row of big numbers with small labels | Leave it out. Show a count only when it comes from live data and someone acts on it. |
| A gradient, blob or circle pattern where an image belongs | Use the listing's own photo. With no photo, show no image area. |
| Small interface pieces floating over a photo as decoration | Show the photo by itself, or show the real interface. |
| Text that cycles through words | Write one headline. |
| A separate card for each item in a list of similar items | Put the items on one surface as rows with a divider between them. Use cards only when each item has its own image. |
| Facts joined with middle dots ("Friday · 6 PM · Studio") | Give each fact its own labeled field or line, or write a sentence. |
| Numbered steps for things that aren't steps | Number only a sequence a person follows in order. |
| Rules or bars between page sections | Separate sections with space and headings. |
| The same tagline, value list or slogan more than once on a page | Say it once. |

- Corners: 6 px on buttons, inputs and tags, 10 px on panels, menus and dialogs, fully round only on chips.
- Shadows only on menus, popovers and dialogs.
- Buttons and other touch targets are at least 44 px tall.
- Check every layout at 375, 768, 1024 and 1440 px wide with no sideways scrolling.

## Listings and events

A resource page shows, in this order:

1. What it is and who it's for, with ages or grades
2. When: schedule or dates. If unknown, write "Dates to be confirmed."
3. Where: street address with a map link, or "Online"
4. Cost
5. Languages it's offered in
6. How to sign up: a "Sign up" button, with a line next to it that names the site where the family finishes, such as "You'll finish signing up on Brightpath's website."
7. Contact: phone and email
8. When CBE last checked the listing, as a date

An event page shows the date and time, street address with a map link, cost, who it's for, an "Add to calendar" link (an .ics file), a sign up link when one is needed and the organizer's contact.

Every page has:

- A title of its own, in the form "Page name | CBE Hub"
- A meta description of 120 to 160 characters
- Sharing tags: `og:title`, `og:description`, `og:image` and `twitter:card`, so a link sent by text shows a title and picture
- A canonical link

## Writing

- Write in plain language, following the 18F Content Guide and AP style. Use short sentences, common words and active voice.
- Address the reader as "you." CBE is "we."
- Dates and times in AP style: Jan. 1, 2027; 6 p.m.; 10 a.m. to noon. Spell out state names in text: Portland, Oregon.
- Buttons are one to three words, start with a verb, name the action and have no period: "Create account," "Add to calendar."
- Link text names where the link goes. Never "click here." No arrow characters on links or buttons.
- Use contractions. Don't write "please."
- Use "sign in," "sign out" and "sign up" for accounts.
- Error messages say what happened and what to do next, without blame: "Enter your email address."
- Write only what is true today. List a language only when the whole site works in it. Show counts that come from the data, never typed in. Say a person checked something only with the date they did.
- The accessibility statement lists only what has been tested, with the date of the test.

## Accessibility

The standard is WCAG 2.2 level AA.

- One H1 per page. Headings go in order with no skipped levels. Text that looks like a heading is marked up as a heading.
- Anything that moves, blinks or scrolls on its own for more than five seconds has a pause control. Motion stops when the device asks for reduced motion.
- Every target outside a sentence is at least 24 by 24 px. Buttons are 44 px tall.
- Every field has a visible label above it. Required fields say so in the label. Errors appear next to the field, set `aria-invalid` and `aria-describedby`, and focus moves to the first error.
- Focus is always visible. The theme draws a 3 px Big Energy outline.
- Images have alt text that says what the image shows. Decorative images use `alt=""`.
- The `html` element's `lang` matches the page language. A right-to-left language also sets `dir="rtl"`.
- Don't rely on color, shape or position alone to carry meaning.

## Checks before every demo or merge

1. Run axe on each changed page (`npx @axe-core/cli <url>` or the axe DevTools extension). Fix every violation.
2. Tab through the page with a keyboard only. Every control is reachable, in order, with visible focus.
3. Look at the page at 375, 768, 1024 and 1440 px, and on an iPhone in Safari.
4. Read the copy against the Writing section.
5. Go through `docs/checklist.md`.
