// Bitcoin Next Friday: One Number, One Reason entry for
// u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.
// Writes one call (1-160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Written 13 Dec 2026: BTC near $47,900, up about 11% on the week after
// the 10 Dec plunge from $50,400 to $46,900, with fear at 7 and Q4 long
// liquidations over $10B. Positioning is washed out, so the reclaim of
// $48,000 squeezes crowded shorts into next Friday (18 Dec).
const ENTRY =
  "BTC closes next Friday at $49,650: $10B in Q4 long liquidations and fear at 7 leave shorts crowded above $48,000, so covering squeezes price higher.";

if (ENTRY.length < 1 || ENTRY.length > 160 || !ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-160 chars, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
