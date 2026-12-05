// Rapid BTC Call Sprint — one-line Bitcoin price call.
// Written 5 Dec 2026, hours after BTC crashed below $46,000
// ($44,487, -16% in 24h). No network, fully deterministic:
// the same call is written on every run, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin snaps back to $47,000 by Sunday: the $44,000 capitulation wick " +
  "flushed leveraged longs, spot bids are stacking, and a 16% one-day drop " +
  "begs a snapback.";

// Gate: entry.txt must be UTF-8, 1-160 chars, one line, not only whitespace.
// The file holds the call with NO trailing newline, so its byte length is
// exactly the call's character count (159) and nothing can push it over.
if (
  CALL.length < 1 ||
  CALL.length > 160 ||
  !CALL.trim() ||
  CALL.includes("\n")
) {
  throw new Error(`call is ${CALL.length} chars, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the file only; never remove /output itself (the grader is read-only
// there and deleting the directory would fail the run).
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
