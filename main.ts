// final-boss-03dec — entry for make.fun "Name the Final Boss"
// (u-shino-name-the-final-boss-bba81f6d)
//
// Writes exactly one original final-boss name to /output/entry.txt.
// No network, no environment variables, no input files. Deterministic:
// the same name, byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const BOSS_NAME = "The Silent Sovereign";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");
