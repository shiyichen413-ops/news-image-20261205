// Entry point for the news-image-20261205 submission.
//
// The whole entry is a single image (entry.png, a front page summing up
// 5 December 2026's world news). Running this file delivers that image
// to the output directory and proves the copy is byte-identical to the
// source before reporting success.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Copy `name` from the repository root into `outputDir`, then read the
 * copy back and compare it byte for byte with the source. Throws if the
 * two differ, so a truncated or corrupted delivery can never pass
 * silently. Returns the number of bytes delivered.
 */
function deliverPicture(outputDir: string, name: string): number {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = readFileSync(join(here, name));

  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, name);
  writeFileSync(target, source);

  const delivered = readFileSync(target);
  if (!delivered.equals(source)) {
    throw new Error(
      `${name}: delivered copy differs from source ` +
        `(${delivered.length} vs ${source.length} bytes)`,
    );
  }
  return delivered.length;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const bytes = deliverPicture(outputDir, "entry.png");
console.log(`entry.png delivered and verified (${bytes} bytes)`);
