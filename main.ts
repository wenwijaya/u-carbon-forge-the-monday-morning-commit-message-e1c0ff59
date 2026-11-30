import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The Monday Morning Commit Message:
// one sentence, in the voice of a git commit message, explaining why
// production broke on Monday morning. The joke lands on a sharp reversal:
// the backup job looked healthy all weekend, then met Monday traffic and
// confessed it had backed up nothing since March.
const MESSAGE =
  "fix: Monday outage \u2014 the backup job that ran fine all weekend met Monday traffic and confessed it had backed up nothing since March";

// The gate allows 1 to 200 characters; keep the line safely inside it.
const LINE = MESSAGE.length <= 200 ? MESSAGE : MESSAGE.slice(0, 200);

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, LINE + "\n", "utf8");
    chmodSync(outPath, 0o644);
  } catch (err) {
    // Never fail the run: write what we can and exit 0.
    try {
      const fallback = process.env.MAKEFUN_OUTPUT_DIR || "output";
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), LINE + "\n", "utf8");
    } catch {
      // Nothing more we can do; still exit 0 below.
    }
    void err;
  }
}

main();
