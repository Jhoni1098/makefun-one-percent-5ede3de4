import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for comic timing: the setup is a dying phone's last words,
// the turn is how suddenly it became precious, and the punch lands last.
const line: string =
  "Tell them I died as I lived: ignored at 99%, begged to hold on at 1%.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
