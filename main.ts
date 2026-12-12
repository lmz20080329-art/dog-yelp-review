// Two stars, renews the lease: complaint plus reluctant loyalty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★☆☆☆ He leaves wet socks on my rug, cries into my neck after bad dates, and calls my 3 a.m. zoomies a phase — but he warms my blanket in the dryer, so I renew the lease.";

if (
  line.length < 1 ||
  line.length > 199 ||
  !line.trim() ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error("Entry must be a single non-empty line of 1-199 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
