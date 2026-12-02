import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A phone's last words at 1% battery: a farewell to the tabs it leaves behind,
// and one grudge it takes with it.
const farewell =
  "Tell my 47 open tabs I loved them — except the one playing music, I never found her.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const out = outDir.endsWith("/") ? outDir + "entry.txt" : outDir + "/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, farewell + "\n", "utf8");
console.log(farewell);
