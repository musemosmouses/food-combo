// Weirdest Food Combo entry: a single original one-line defense,
// written out to entry.txt by a tiny fixed program. Nothing here
// varies between runs — no clock reads, no random values, no network
// calls — so the bytes the grader sees are identical every single
// time. The grader points MAKEFUN_OUTPUT_DIR at its own output folder;
// running by hand without that variable drops the file into a local
// out/ folder instead.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The defense itself: one sentence, safely inside the 199-character gate.
// It stands up for a real Italian habit — gelato con olio e sale, olive
// oil and flaky salt over vanilla ice cream, served in gelaterias for
// generations — and argues it on texture and flavor: the oil turns silky
// on the cold cream, the salt wakes the vanilla up, and afterwards a
// plain scoop feels like something is missing. Nobody has to take the
// pairing on faith: the name of the dish is the receipt that it exists.
const DEFENSE =
  "A drizzle of olive oil and flaky salt on vanilla ice cream: Italian gelato con olio e sale — the oil goes silky, the salt wakes the vanilla, and plain scoops taste unfinished after.";

// Refuse to emit an entry the gate would throw out: anything longer
// than 199 characters, or a file holding nothing but whitespace.
function assertGateOk(text: string): void {
  if (text.length > 199 || text.trim().length === 0) {
    throw new Error(`entry length ${text.length} is outside 1..199 characters`);
  }
}
assertGateOk(DEFENSE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must contain exactly the one sentence,
// byte for byte, so the judge reads the defense and nothing else.
writeFileSync(join(outDir, "entry.txt"), DEFENSE, "utf8");
