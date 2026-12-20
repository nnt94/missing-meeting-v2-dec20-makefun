// The Funniest Excuse for Missing a Meeting — make.fun one-liner entry, v2
// "My Calendar Declined For Me".
// Motif scan of 2,000 field titles (field 10,553 at 08:03 VN 20/12/2026):
// the crowded clusters are attended-in-my-head / dream / rehearsal lines
// (attended 114, rehearsed/rehearsal 81, dream 28), wrong-meeting lines
// (wrong 72), future-me lines (future 75), shower/shampoo rehearsals
// (shower 51, shampoo 24) and apology lines. Calendar titles exist (91)
// but the specific mechanism here is rare: only 15 titles use "declined",
// none use "conflict", and one uses "support". So the joke is not "my
// calendar forgot" — it is that the calendar acted on its own authority,
// declined the invite over a conflict only it could see, and the employee,
// equally surprised, publicly backs the decision instead of apologising.
// The punchline is the loyalty: the software gets defended like a
// colleague who made a judgment call. One sentence, exactly 20 words.
// The approved draft ran 26 words, over the 20-word gate, so it was
// trimmed to the gate while keeping the mechanism and the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "My calendar declined me over a conflict only it could see; surprised as you, I give it my full support.";

// Gate: a single English sentence of at most 20 words (line is exactly 20).
const LIMIT = 20;
const words = line.trim().split(/\s+/);
if (words.length < 1 || words.length > LIMIT) {
  throw new Error(`line is ${words.length} words, gate allows 1-${LIMIT}`);
}
const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`line must be a single sentence, found ${sentences.length}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${words.length}/${LIMIT} words, 1 sentence -> ${out})`);
