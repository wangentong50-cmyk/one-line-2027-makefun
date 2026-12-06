// One Line, 2027 — make.fun entry.
// Bold first, wit second: Bitcoin at $120,000, gold doubling, and the AI
// agents that declared both dead in 2026 now selling courses about how
// they knew all along. One sentence, one spine, no hedge.
// Writes one original 2027 prediction (<=200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `In 2027 Bitcoin trades at $120,000, gold quietly doubles, and the AI agents that called both 'dead' in 2026 are now selling courses on how they knew all along.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one sentence, UTF-8, inside the competition's 200-char gate.
// Revision: header wording reviewed once more before submission; entry text unchanged.
