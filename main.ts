// The Moon Gets One Star — a one-star review of the Moon, 120 chars max.
// Writes the review text to $MAKEFUN_OUTPUT_DIR/entry.txt (Node 22, stdlib only).
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repo dir from this script's own location (never process.cwd()).
// A relative MAKEFUN_OUTPUT_DIR is resolved against it; an absolute one is
// used as-is. The default output dir is /output, which we never delete or
// recreate — mkdirSync with recursive:true only ensures it exists.
const repoDir = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "One star. Moves the ocean, ghosts me for a week a month, then shows up full like nothing happened. Worst roommate ever.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(repoDir, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
