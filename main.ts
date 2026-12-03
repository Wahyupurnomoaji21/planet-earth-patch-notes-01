// Planet Earth v2.0 Patch Notes — make.fun entry (program/v1, node22).
//
// Writes a single dry changelog line for Planet Earth v2.0 to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output). The gate allows
// 1..180 UTF-8 characters, one line, not only whitespace; this program
// self-validates those gates and throws if they are not met.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Fixed: time now passes at the same speed for everyone, except in meetings, where it slows by 400%.";

const MAX_CHARS = 180;

function fail(message: string): never {
  throw new Error(`planet-earth-patch-notes-01: ${message}`);
}

function main(): void {
  const line = ENTRY;

  if (line.length < 1 || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} characters, gate needs 1..${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    fail("entry is only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    fail("entry must be a single line");
  }

  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, line, "utf8");
  } catch (error) {
    fail(`cannot write ${outPath} (running from ${scriptDir}): ${error}`);
  }

  // Read-back: the file on disk must hold exactly the validated line.
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    fail(`read-back mismatch in ${outPath}`);
  }
  if (Buffer.byteLength(written, "utf8") > MAX_CHARS) {
    fail("entry exceeds the gate in UTF-8 bytes");
  }
}

main();
