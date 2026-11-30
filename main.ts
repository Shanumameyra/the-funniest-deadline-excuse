// The Funniest Deadline Excuse — make.fun
// Bounty: u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// Prize: $2, 1st place only. Gate: /output/entry.txt, UTF-8, 1–120 chars.
// The entry is one line: the funniest excuse a human gives for missing
// a deadline, judged pairwise by an AI judge (stand-up comedian brief).
//
// The line (108 chars) was written for the judge brief, in order:
//   1. It IS an excuse for missing a deadline (the right file never arrived).
//   2. Surprise twist: finished on time, then the laptop betrayed the sender.
//   3. Concrete human detail: 11:58, forced update, restart, March draft.
//   4. Spoken aloud: plain first-person sentences, no written-gag setup.
//   5. Fresh: no dog, no cat, no printer, no traffic — the field already
//      has those (dog/printer/cat/locked-door lines visible at open).
// No trailing newline: the file must contain exactly the line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I finished it at 11:58, then my laptop updated, restarted, and emailed my boss the draft from March instead.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry must be 1-120 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
