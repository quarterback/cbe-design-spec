// Copies AGENTS.md into the formats other AI coding tools read.
// Run after editing AGENTS.md: npm run sync
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const rules = readFileSync("AGENTS.md", "utf8");
const description =
  "Apply CBE's brand, writing and accessibility rules when building or changing any page, component, style or copy on a Center for Black Excellence site.";

export const outputs = {
  "skills/cbe-brand/SKILL.md": `---\nname: cbe-brand\ndescription: ${description}\n---\n\n${rules}`,
  ".cursor/rules/cbe-brand.mdc": `---\ndescription: ${description}\nglobs:\nalwaysApply: true\n---\n\n${rules}`,
  "CLAUDE.md": "@AGENTS.md\n",
};

if (process.argv[1].endsWith("sync.mjs")) {
  mkdirSync("skills/cbe-brand", { recursive: true });
  mkdirSync(".cursor/rules", { recursive: true });
  for (const [file, text] of Object.entries(outputs)) writeFileSync(file, text);
  console.log(`Wrote ${Object.keys(outputs).join(", ")}.`);
}
