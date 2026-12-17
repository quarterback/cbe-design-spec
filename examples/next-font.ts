// Next.js: load Public Sans with next/font. It downloads the font at build
// time and serves it from your own domain, so visitors never call Google.
// Use this instead of theme/fonts.css.
//
// app/layout.tsx:
//   import { publicSans } from "./fonts";
//   <html lang={locale} className={publicSans.variable}>
//
// Then in your global CSS, after cbe-theme.css:
//   :root { --cbe-font: var(--font-public-sans), "Helvetica Neue", Arial, sans-serif; }

import { Public_Sans } from "next/font/google";

export const publicSans = Public_Sans({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-public-sans",
});
