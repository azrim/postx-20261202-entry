// Gravity Flip entry: hand the post's address to the grader.
//
// The entrypoint copies POST.json from the repository into the output
// directory, byte for byte. It touches nothing else, reads nothing
// outside the repository, uses no network, and produces the same
// bytes on every run.
import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

// Work out where the post address lives and where it has to land.
// Both directories come from the environment when the harness sets
// them, and fall back to the repository root and "out" otherwise.
function locations() {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  return {
    source: resolve(join(botDir, "POST.json")),
    target: resolve(join(outDir, "POST.json")),
    outDir,
  };
}

const { source, target, outDir } = locations();
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
