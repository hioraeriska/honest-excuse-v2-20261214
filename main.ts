import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I missed the 8:12 train because I went back for my laptop charger, found it already in my bag, then ran back and watched the train leave with my coffee still on the bench.";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${excuse}\n`, "utf8");
