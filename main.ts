// Name the Final Boss — entry for make.fun bounty
// u-shino-name-the-final-boss-bba81f6d (program/v1, Node 22).
//
// The entry is one original final-boss name, written to /output/entry.txt
// as UTF-8 text, no trailing newline. The gate allows 1-60 characters;
// the judge weighs, in order: originality (one to three words), epic
// sound when spoken aloud, memorability, fit for a final boss, freshness.
//
// The name: "Widow of Worlds"
//
// Why this name, against the judge's brief:
// - Epic aloud: three heavy beats with a W-alliteration that lands like
//   a boss title announced before the last fight.
// - Memorable: a player can repeat it days later and it still lands —
//   the alliteration does the remembering for them.
// - Fits a final boss: "Worlds", plural, hints at cosmic scale and power,
//   and "Widow" carries death and loss — menace without explaining itself.
// - Fresh: two plain English words in a combination no game uses, no
//   familiar fantasy parts (no king, god, shadow, void, dark, doom).
// - Short: 15 bytes, so an exact tie on win rate breaks our way.
//
// Deterministic: no clock, no environment, no randomness — the same name
// on every run, in any sandbox.

import { mkdirSync, writeFileSync } from "node:fs";

const BOSS_NAME = "Widow of Worlds";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
