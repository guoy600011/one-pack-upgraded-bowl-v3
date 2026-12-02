// One Pack, One Seriously Upgraded Bowl — v3
// Brown-butter tomato egg-drop ramen: one single pack of instant noodles,
// upgraded with nutty brown butter, caramelised tomato paste, silky egg
// ribbons, black vinegar and chilli crisp.
// Writes the recipe to /output/entry.txt (gate: 1-1000 UTF-8 characters).
import { mkdirSync, writeFileSync } from "node:fs";

// Design intent: the recipe reads as one cookable flow, not a shopping list —
// ingredients are grouped by role (broth / protein / veg / egg / toppings) so a
// reader can mise en place in one pass, and the steps stay in strict time order
// (butter first, egg last, acid off the heat) so nothing overcooks. Kept under
// the 1000-char gate with room to spare (990) so a future variation line fits
// without re-cutting the core steps.
const recipe = `Brown-butter tomato egg-drop ramen — one pack instant noodles.

Broth: 20 g butter, 1 tbsp tomato paste, 1 tsp soy sauce, 1 tsp black vinegar. Protein: 100 g tofu, cubed. Veg: 1 tomato (150 g), diced, 40 g spinach, 2 spring onions. Egg: 1. Toppings: 1 tsp chilli crisp, 1 tsp sesame seeds.

1. Medium heat: melt butter 1 min until amber; stir in tomato paste, 1 min.
2. Add tomato, 500 ml water, sachet; high heat, boil 2 min.
3. Add noodles, cook 2 min, stirring.
4. Add tofu, cook 1 min.
5. Low heat: drizzle beaten egg in a spiral, wait 20 sec, stir once.
6. Off the heat, stir in soy, vinegar, spinach, 30 sec.
7. Bowl up: noodles, broth, chilli crisp, sesame, spring onions.

Variations: (1) Swap tofu for 80 g shredded chicken. (2) Creamy: stir in 2 tbsp cream with the soy.

Tips: (1) Pull butter off once amber and nutty; burnt butter tastes bitter. (2) Cook noodles 30 sec under packet time; they finish in the broth. (3) Drizzle egg on low heat, not a boil, so ribbons stay silky.`;

const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, must be 1-1000`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
