// Checks the spec: every color pair the rules allow passes WCAG 2.2 AA,
// and the copies of AGENTS.md match it. Run: npm run check
import { readFileSync } from "node:fs";
import { outputs } from "./sync.mjs";

const hex = (h) => h.replace("#", "").match(/../g).map((x) => parseInt(x, 16) / 255);
const lum = (h) => {
  const [r, g, b] = hex(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

// [name, text, background, minimum]. 4.5 for text, 3 for controls and focus.
const pairs = [
  ["White on Royalty", "#ffffff", "#5f3290", 4.5],
  ["Royalty on white", "#5f3290", "#ffffff", 4.5],
  ["Royalty on page", "#5f3290", "#f4f4f4", 4.5],
  ["Royalty deep on tint", "#3d1f5e", "#f2edf8", 4.5],
  ["Black on Joy", "#000000", "#fdb813", 4.5],
  ["Black on Big Energy", "#000000", "#ee6225", 4.5],
  ["Black on Excellence", "#000000", "#ffd700", 4.5],
  ["Black on Futures", "#000000", "#2fb14a", 4.5],
  ["Black on Accent", "#000000", "#a9c538", 4.5],
  ["Secondary text on white", "#4a4a4a", "#ffffff", 4.5],
  ["Secondary text on page", "#4a4a4a", "#f4f4f4", 4.5],
  ["Tertiary text on white", "#6b6b6b", "#ffffff", 4.5],
  ["Success text on white", "#1d6b2d", "#ffffff", 4.5],
  ["Warning text on white", "#a8400f", "#ffffff", 4.5],
  ["Error on white", "#b42318", "#ffffff", 4.5],
  ["Field border on white", "#8c8c8c", "#ffffff", 3],
  ["Focus ring on white", "#ee6225", "#ffffff", 3],
  ["Dark: white on page", "#ffffff", "#121212", 4.5],
  ["Dark: white on surface", "#ffffff", "#1c1a1f", 4.5],
  ["Dark: Royalty light on surface", "#c9b3e6", "#1c1a1f", 4.5],
  ["Dark: black on Royalty light", "#000000", "#c9b3e6", 4.5],
  ["Dark: secondary text on surface", "#c7c7c7", "#1c1a1f", 4.5],
  ["Dark: tertiary text on page", "#a8a8a8", "#121212", 4.5],
  ["Dark: white on secondary", "#ffffff", "#2a2233", 4.5],
  ["Dark: error on page", "#f97066", "#121212", 4.5],
  ["Dark: focus ring on page", "#ee6225", "#121212", 3],
  ["Dark: field border on surface", "#8c8c8c", "#1c1a1f", 3],
  ["Dark: success text (Futures) on surface", "#2fb14a", "#1c1a1f", 4.5],
  ["Dark: warning text (Big Energy) on surface", "#ee6225", "#1c1a1f", 4.5],
];

let failed = 0;
for (const [name, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)} to 1  ${name} (needs ${min})`);
}

for (const [file, text] of Object.entries(outputs)) {
  if (readFileSync(file, "utf8") !== text) {
    failed++;
    console.log(`FAIL  ${file} doesn't match AGENTS.md. Run npm run sync.`);
  }
}

JSON.parse(readFileSync("tokens/tokens.json", "utf8"));

if (failed) {
  console.log(`\n${failed} check${failed === 1 ? "" : "s"} failed.`);
  process.exit(1);
}
console.log(`\nAll ${pairs.length} color pairs pass, and the rule files match AGENTS.md.`);
