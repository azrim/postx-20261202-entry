// Gravity Flip entry: hand the post's address to the grader.
// This program copies POST.json from the repository into the output
// directory, byte for byte, and does nothing else. It reads no files
// outside the repository, uses no network, and writes the same bytes
// on every run.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
