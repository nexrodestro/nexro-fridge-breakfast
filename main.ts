// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// Fridge Raid Breakfast — The 5 Student Recipe.
// Hole-in-One Toast: egg-in-a-hole with garlicky yogurt & peas.
// A real 10-minute dish, one pan + kettle, exact amounts for every
// ingredient and an honest protein figure with the maths shown.
const TEXT = [
  "Hole-in-One Toast — egg-in-a-hole with garlicky yogurt & peas",
  "Ingredients: 2 slices bread, 2 eggs, 1 tbsp butter, 100g Greek yogurt, 1 small garlic clove, 80g frozen peas, salt, pepper, chilli flakes.",
  "1. Cut a 5cm hole in each slice (keep the rounds).",
  "2. Melt butter in a pan on medium heat; fry bread and rounds 1 min.",
  "3. Crack an egg into each hole; cook 2 min until the white sets.",
  "4. Flip once, cook 1 min more; the yolk stays runny.",
  "5. Tip peas into a mug, cover with boiling water, drain after 2 min.",
  "6. Stir crushed garlic and a pinch of salt into the yogurt.",
  "7. Plate the toast, spoon peas beside it, dollop yogurt on top, scatter chilli flakes.",
  "Protein: ~30g per serving (eggs 12g, yogurt 10g, bread 7g, peas 4g). 10 minutes, one pan + kettle.",
].join("\n");

mkdirSync("/output", { recursive: true });
if (TEXT.length < 1 || TEXT.length > 1000 || !TEXT.trim() || TEXT.endsWith("\n") || TEXT.split("\n").length !== 10) {
  throw new Error("entry text fails the gate: must be 1-1000 chars, 10 lines, no trailing newline");
}
writeFileSync("/output/entry.txt", TEXT, "utf8");
