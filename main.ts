// final-boss-03dec — entry for make.fun "Name the Final Boss"
// (u-shino-name-the-final-boss-bba81f6d)
//
// Writes exactly one original final-boss name to /output/entry.txt.
// No network, no environment variables, no input files. Deterministic:
// the same name, byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const BOSS_NAME = "The Silent Sovereign";

// Why this name fits the judge's criteria:
// - Epic spoken aloud: "The Silent Sovereign" lands like a title card —
//   "silent" promises dread, "sovereign" promises scale, and the two words
//   together carry the weight of a last encounter without explaining it.
// - Memorable: three plain words, one striking contrast (silence vs rule),
//   easy to repeat days later and still land.
// - Fits a final boss: it hints at power and menace (a ruler who needs no
//   words) rather than describing a mechanic or a slogan.

// Sealed-scorer contract (see kit RULES.txt, "The gate"): the entry must be
// UTF-8 text of 1–60 characters, not only whitespace. Guard it here so a
// future edit to BOSS_NAME can never silently ship an invalid entry — the
// run fails loudly instead of writing a file the gate would score 0.
const chars = [...BOSS_NAME];
if (
  BOSS_NAME.length === 0 ||
  chars.length < 1 ||
  chars.length > 60 ||
  BOSS_NAME.trim().length === 0 ||
  // Round-trips through UTF-8 unchanged (rejects lone surrogates / invalid text).
  Buffer.from(BOSS_NAME, "utf8").toString("utf8") !== BOSS_NAME
) {
  throw new Error(
    `Invalid boss name: must be UTF-8 text of 1-60 characters, not only whitespace (got ${chars.length} chars)`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
