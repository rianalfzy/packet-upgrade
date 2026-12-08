// One small packet that upgrades instant noodles.
// Chili crisp oil, for a moment of luxury.
// Deterministic: no network, randomness, clock, or input.
// Creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Add a tiny packet of chili crisp oil: instant noodles deserve one moment of genuine luxury.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
