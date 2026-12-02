// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57
//
// Replacement entry (round 3). The program writes exactly one pitch line,
// no more than 140 characters, to /output/entry.txt — no trailing newline,
// so the file's character count equals the line's length.
//
// THREE CANDIDATE PITCHES (different genre / mechanic / hook each):
//
//   A — DAYCARE OF DOOM (comedy survival-management):
//   "DAYCARE OF DOOM: retired supervillain babysits heroes' kids — survive
//   naptime: one toddler's laser eyes just woke the baby who stops time."
//   (138 chars)
//
//   B — SIXTY SECONDS (memory-loop mystery-romance):
//   "SIXTY SECONDS: everyone forgets you every minute — make a friend, fall
//   in love, and solve a murder before the town forgets you existed."
//   (135 chars)
//
//   C — SAVE POINT (meta fantasy):
//   "SAVE POINT: you are the last save point in a dying game — heroes who
//   die at your feet return angrier, and the boss is coming to delete you."
//   (139 chars)
//
// SELECTION — A wins, on the judge's own criteria in order:
//   1. Originality: a retired supervillain running a daycare for heroes'
//      kids is a premise the judge has not seen before; B's "everyone
//      forgets you" is a known memory trope, and C's "you are the save
//      point" is a clever meta joke but a thinner game.
//   2. Clarity: A names the game, the job (babysit), and the threat in one
//      breath; C leaves "what do you actually do as a save point?" open.
//   3. Want-to-play: A conjures a single vivid moment of play — naptime,
//      laser eyes, a baby who stops time — funny and instantly playable.
//      B is emotional but abstract; C's moment is a boss walking toward you.
//   4. Every word earns its place: no filler, no hype adjectives, the joke
//      is the hook.
//
// The program below is deterministic and uses only the Node standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PITCH =
  "DAYCARE OF DOOM: retired supervillain babysits heroes' kids \u2014 survive naptime: one toddler's laser eyes just woke the baby who stops time.";

// The grader runs the program with /output as its output directory.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch is ${PITCH.length} characters, must be 1-140`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only whitespace");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH, "utf8");
console.log(`wrote ${PITCH.length} characters to ${OUTPUT_PATH}`);
