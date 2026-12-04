// news-image-20261204 — "THE WORLD" front page for Friday, 4 December 2026.
// Copies the pre-built entry.png next to this file into the output directory.
// Node 22, standard library only, no network at runtime.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
if (!existsSync(source)) {
  throw new Error("entry.png not found next to main.ts");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dest = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
console.log(`Wrote ${dest} (${statSync(dest).size} bytes)`);
