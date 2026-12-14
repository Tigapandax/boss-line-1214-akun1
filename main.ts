// thinking: The unsendable line needs one exact workplace moment, not a
// generic complaint: my idea presented in all-hands, the promotion going to
// the boss's nephew, and the final detail — he still calls me "the
// spreadsheet guy" — carries the sting without raising its voice.
// thinking_revised: Dropped a 2 a.m. final_v7_REAL variant that stacked too
// many grievances; one moment (all-hands idea, nephew promoted) hits harder
// and the polite opening "I loved watching" makes it sound like the message
// you would actually type and delete.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I loved watching my idea get promoted in all-hands — shame the promotion went to your nephew, who still calls me 'the spreadsheet guy.'";

const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200 characters`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${entry.split(/\s+/).length} words)`);
