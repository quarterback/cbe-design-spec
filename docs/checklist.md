# Sign-off checklist

CBE reviews each Hub release against this list. Run through it before every demo. Each line is a yes or no.

## Functionality

- [ ] Every resource page shows who it's for, when, where, cost, languages, how to sign up, a contact and the date CBE last checked it.
- [ ] Every event page shows the date and time, a street address with a map link, cost, who it's for, the organizer's contact and an "Add to calendar" link that opens in Apple, Google and Outlook calendars.
- [ ] Each sign up button reads "Sign up," with a line next to it that names the site where the family finishes.
- [ ] The Events page opens on what's coming up next.
- [ ] Search and every filter return the right listings, and "Clear filters" resets them.
- [ ] A link to any page, sent by text or posted on social media, shows a title, a description and a picture.
- [ ] Missing pages return a 404 with a way back to the Hub.

## Accessibility (WCAG 2.2 AA)

- [ ] axe reports no violations on any changed page, in light and dark mode.
- [ ] Each page has one H1, headings in order with no skipped levels, and a title of its own in the form "Page name | CBE Hub."
- [ ] Every control can be reached and used with a keyboard, in a sensible order, with visible focus.
- [ ] Nothing moves, blinks or rotates for more than five seconds without a pause control, and nothing moves when the device asks for reduced motion.
- [ ] Every field has a visible label. Errors show next to the field, are read by screen readers and move focus to the first error.
- [ ] Every target outside a sentence is at least 24 by 24 px. Buttons are at least 44 px tall.
- [ ] Every text and background pair is one the brand rules allow.
- [ ] Every image has alt text, or `alt=""` if it's decorative.
- [ ] The accessibility statement lists only what was tested, with the test date.

## Usability

- [ ] Each page works at 375, 768, 1024 and 1440 px with no sideways scrolling.
- [ ] Each page works on an iPhone in Safari and an Android phone in Chrome.
- [ ] Lists of programs, events and organizations use rows a person can scan, with real photos or no image area. No gradient or pattern fills.
- [ ] Each screen has one main action.
- [ ] A family can find a program, see when and where it meets and reach the sign up link in three taps or fewer from the home page.

## Brand and writing

- [ ] Public Sans is the only typeface.
- [ ] Colors come from the theme. No raw hex values in components.
- [ ] None of the patterns in the "Don't" column of the brand rules appear: no labels above headings, stat rows, rotating words, floating interface pieces, middle dot strings, decorative numbers or repeated slogans.
- [ ] Copy is sentence case, plain language and AP style, with buttons named for their action.
- [ ] Every claim on the site is true today: languages, counts, "checked by" dates and accessibility claims.

## Staging

- [ ] Staging is hidden from search engines with a `Disallow: /` rule in robots.txt and a noindex header, or sits behind a password.
- [ ] Staging shows CBE's real listings.
