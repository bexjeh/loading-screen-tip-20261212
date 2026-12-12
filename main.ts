import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One loading-screen tip about the sourdough starter you accidentally adopted.
const geraldTip =
  "Tip: Naming your sourdough starter was a mistake; discarding half of Gerald before coffee every Sunday feels less like baking, more like shared custody.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), geraldTip, "utf8");
