// Kimchi-cheese beef noodles - one pack, seriously upgraded.
// Plain top-level flow: validate the recipe, write entry.txt, verify it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const BOWL_TEXT = `KIMCHI-CHEESE BEEF NOODLES - one pack, upgraded.
Broth boost: 1 tbsp gochujang + 1 tsp soy sauce + 1 tsp sesame oil + 1/2 tsp sugar, stirred in.
Protein: 120 g beef mince, browned.
Vegetables: 80 g kimchi + 40 g spring onion + 30 g bean sprouts.
Egg: 1 egg, soft-boiled.
Toppings: 30 g cheddar + 1 tsp toasted sesame seeds + 1 tbsp crispy garlic.
1. Brown beef in 1 tsp oil, 3 min, breaking it up.
2. Boil 500 ml water; add noodles; cook 2 min, loosening them.
3. Stir in gochujang, soy sauce, sesame oil and sugar; cook 1 min.
4. Add kimchi; cook 1 min more, then take off the heat.
5. Meanwhile boil the egg 6 min, chill, peel, halve.
6. Serve: noodles, broth, beef, kimchi, sprouts, egg, spring onion, cheddar, sesame, garlic.
Variations: (1) swap beef for 120 g pork belly, browned 4 min; (2) stir in 2 tbsp cream cheese instead of cheddar.
Anti-soggy tips: (1) cook noodles 1 min under packet time; (2) add cheese off the heat so it melts; (3) serve at once, never let noodles soak.`;

const OUTPUT_FILE = "entry.txt";
const { MAKEFUN_OUTPUT_DIR: outputDir = "/output" } = process.env;

// Gate: 1-1000 characters, and at least one non-whitespace character.
const totalChars = Array.from(BOWL_TEXT).length;
if (totalChars < 1 || totalChars > 1000) {
  throw new Error(`BOWL_TEXT is ${totalChars} chars, gate is 1-1000`);
}
if (!/\S/.test(BOWL_TEXT)) {
  throw new Error("BOWL_TEXT is only whitespace");
}

const outPath = resolve(outputDir, OUTPUT_FILE);
mkdirSync(outputDir, { recursive: true });
writeFileSync(outPath, BOWL_TEXT, "utf8");
const verified = readFileSync(outPath, "utf8");
if (verified !== BOWL_TEXT) {
  throw new Error(`${OUTPUT_FILE} verification failed`);
}
console.log(`${OUTPUT_FILE} written OK (${Array.from(verified).length} chars)`);
