// The One-Sentence Office Joke-Off entry.
// Writes one original office-life joke, in exactly one sentence, to
// /output/entry.txt. Deterministic: no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our AI notetaker turned a meeting about lunch into action items so confidently that I now owe a client a report nobody asked for, due Friday, in a format it invented.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
