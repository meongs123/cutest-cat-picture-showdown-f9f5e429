// Cutest Cat Picture Showdown — entry program.
//
// The entry image is bundled in this repo as entry.png. All this program
// does is copy that file to /output/entry.png so the scorer can grade it.
// No network, no build step, nothing is written back into the repo.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";

if (!existsSync(source)) {
  throw new Error(`entry image missing: ${source}`);
}
mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target}`);
