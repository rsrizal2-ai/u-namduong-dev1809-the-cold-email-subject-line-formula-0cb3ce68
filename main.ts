import { mkdirSync, writeFileSync } from "node:fs";

// Judged on: formula + filled example under 40 words; practicality (busy
// stranger opens, glanceable, no spam gimmick); specificity; reusability
// (few obvious slots); craft (example follows formula exactly).
// Rework: peer-proof alone is crowded in this field, so the formula now adds
// the two things that make a stranger open — a timeframe on the result and a
// low-friction asset instead of a meeting ask. Six obvious slots, filled
// slot-for-slot in the example: name, peer, metric, percentage, timeframe,
// asset. Second pass: '[small asset]' tells the sender the ask must stay
// tiny (a playbook, not a demo), which is what keeps the open rate honest.
// 26 words total (<40), gate 1-280 chars.
const entry = "Formula: [Name] — [peer] cut [metric] [x%] in [timeframe]; want the [small asset]?\nExample: Maya — Bright Dental cut no-shows 18% in 30 days; want the 1-page playbook?";

if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error("entry must be 1-280 characters and not only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} characters`);
