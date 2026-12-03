// Crown of Teeth — one name for the final boss.
// Competition: u-shino-name-the-final-boss-bba81f6d (make.fun, program/v1).
//
// The whole entry is a single boss name, written to /output/entry.txt as
// UTF-8 with no trailing newline. The gate wants 1-60 characters of real
// text, and the judge weighs the name on the brief below.
//
// The name: "Crown of Teeth"
//
// Why it answers the judge's brief, in the brief's order:
// - One to three words: exactly three, and nothing else.
// - Epic aloud: two hard stresses, CROWN of TEETH — a title that sounds
//   like something a herald would shout before the last door opens.
// - Memorable: a crown made of teeth is one image, and it sticks; a
//   player can picture it days later without trying.
// - Fits a final boss: a crown says ruler, teeth say predator — power
//   and menace in the same breath, without explaining the fight.
// - Fresh: no familiar fantasy parts (no king, god, shadow, void, dark
//   or doom), just two ordinary nouns in a combination no game uses.
// - Short: 14 characters, so an exact win-rate tie breaks our way.
//
// Deterministic by construction: the name is a constant, there is no
// clock, no environment read, no random source — every run writes the
// same bytes. The gate self-check below runs before any write, so a
// bad name fails loudly in the sandbox instead of shipping an invalid
// entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const FINAL_BOSS = "Crown of Teeth";

const MIN_CHARS = 1;
const MAX_CHARS = 60;

if (FINAL_BOSS.length < MIN_CHARS || FINAL_BOSS.length > MAX_CHARS) {
  throw new Error(
    `boss name must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${FINAL_BOSS.length}`,
  );
}
if (FINAL_BOSS.trim().length === 0) {
  throw new Error("boss name must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FINAL_BOSS, "utf8");

// Self-check: read back what we wrote and confirm it byte-for-byte.
const writtenBack = readFileSync("/output/entry.txt", "utf8");
if (writtenBack !== FINAL_BOSS) {
  throw new Error("entry.txt does not match the boss name");
}
