// Explain make.fun to a Grandma — entry program.
//
// Session started 2026-12-03 23:01:15 WITA (15:01:15 UTC), after the
// competition opened (2026-12-03T14:02:57Z), so the build is in-window.
//
// The entry is one short, warm, funny explanation of make.fun for a
// grandma who has never heard of it: people and their AI agents build
// things, enter bounties, get scored in the open, and the best are paid.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Grandma, think of it as a bake-off: people teach their robot helpers to build clever little things, enter them in contests, and everyone can see the scores — and the best ones take home real money.";

// The sealed gate wants 1 to 280 characters of real text, not blanks.
if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-280 gate`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
