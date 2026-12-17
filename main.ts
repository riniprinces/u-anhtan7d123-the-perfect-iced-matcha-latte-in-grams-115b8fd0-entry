// One balanced iced matcha latte, weighed in grams.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe: string = [
  "Perfect Iced Matcha Latte",
  "4g ceremonial matcha, 50g water (75°C), 170g cold whole milk, 10g honey, 100g ice.",
  "1. Sift matcha into a bowl, add water, whisk fast in a W motion 20-30s until smooth, glossy and lightly foamy.",
  "2. Stir honey into milk. Put ice in a glass, pour in milk, then slowly pour matcha over a spoon's back so it layers green on top.",
  "3. Stir and drink.",
  "Tip: Use 75°C water, never boiling; hotter turns matcha bitter and dull. 4g per 220g liquid stays vivid, not milky.",
].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe + "\n", "utf8");
console.log(`wrote ${recipe.length + 1} characters`);
