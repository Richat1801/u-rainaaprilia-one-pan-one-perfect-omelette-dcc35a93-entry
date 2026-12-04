// One Pan, One Perfect Omelette — deterministic entry writer.
//
// Reads the recipe shipped beside this file (recipe.txt) and writes it
// byte-for-byte to /output/entry.txt. No network, no randomness, no clock:
// two runs produce identical bytes.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const recipe = readFileSync(join(here, "recipe.txt"), "utf8");
const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, recipe, "utf8");
