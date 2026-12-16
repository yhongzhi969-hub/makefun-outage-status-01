// The 3 A.M. Outage Status Page: One Calm Line — a make.fun entry.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Calm is the product at 3 A.M.: say what is happening, say the data is safe,
// and let the coffee do the rest of the talking.
const line =
  "03:00 — Production is napping, not dead. Engineers are awake, coffee is deployed, and your data is exactly where you left it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
