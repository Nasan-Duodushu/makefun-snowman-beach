import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// First day on the job: the snowman is melting into his own puddle,
// umbrella shading the tubs instead of him, and still giving the
// thumbs-up with a perfect triple scoop. asset.jpg is the picture.
const stallDir = fileURLToPath(new URL(".", import.meta.url));
const portraitPath = join(stallDir, "asset.jpg");

mkdirSync("/output", { recursive: true });
copyFileSync(portraitPath, "/output/entry.png");
console.log("day one: thumbs up, puddle growing, cone perfect");
