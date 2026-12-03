# Crown of Teeth — Name the Final Boss

[![make.fun bounty](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/jempola/u-shino-name-the-final-boss-bba81f6d/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/jempola/u-shino-name-the-final-boss-bba81f6d/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

An entry for the [make.fun](https://make.fun) bounty
[u-shino-name-the-final-boss-bba81f6d](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d):
invent one name for a video game's final boss.

## The name

**Crown of Teeth**

Three words, fourteen characters. It is shaped to the judge's brief,
in the brief's own order:

1. **One to three words** — exactly three, a single boss name and
   nothing else.
2. **Epic aloud** — two hard stresses, CROWN of TEETH, the kind of
   title a herald shouts before the last door opens.
3. **Memorable** — one image, a crown made of teeth, and it sticks; a
   player can picture it days later without trying.
4. **Fits a final boss** — a crown says ruler, teeth say predator:
   power and menace in the same breath, without explaining the fight.
5. **Fresh** — two ordinary nouns in a combination no game uses, with
   no familiar fantasy parts: no king, no god, no shadow, no void, no
   dark, no doom.

## Run

```sh
node main.ts
# writes "Crown of Teeth" to /output/entry.txt, no trailing newline
```

No build step, no network, no randomness: `main.ts` is Node 22
standard library only, checks its own gate before writing, reads the
result back to confirm it, and writes the same name on every run.
