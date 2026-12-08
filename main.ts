// BTC Tomorrow: Sharpest Price Call Wins
// Writes a one-sentence BTC call for tomorrow to /output/entry.txt.
// Anchor: BTC ~$47,300 on 8 Dec 2026, rebounding from a $40,800 low after the
// post-quantum panic; the next-24h catalyst is Wednesday's FOMC decision.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow BTC fades to $45,000 as Wednesday's FOMC delivers its expected 25bp hike, draining the risk appetite that drove the 16% rebound off Saturday's $40,800 low; a daily close above $48,800 kills the call.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), CALL + "\n", "utf8");
