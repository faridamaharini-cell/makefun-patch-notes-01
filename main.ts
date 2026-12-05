// Planet Earth v2.0 Patch Notes — make.fun entry (program/v1, node22).
// Writes one single-line patch note to <output>/entry.txt.
// The output directory comes from MAKEFUN_OUTPUT_DIR (set by the harness)
// with /output as the fallback. The program reads no input files and
// needs no network, so the working directory never matters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Fixed a bug where the weekend auto-updated to Monday overnight.";

// The sealed gate only ever judges a file that is UTF-8 text of 1-180
// characters and not only whitespace, on one line. Refuse to write
// anything that would fail it, instead of shipping a bad artifact.
const line = ENTRY_LINE;
if (
  line.length < 1 ||
  line.length > 180 ||
  line.trim().length === 0 ||
  /[\r\n]/.test(line)
) {
  console.error(
    `entry line fails the gate: ${line.length} chars, ` +
      `whitespace-only=${line.trim().length === 0}, ` +
      `has-newline=${/[\r\n]/.test(line)}`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${join(outputDir, "entry.txt")} (${line.length} chars)`);
