// Missed the 9 AM Call? Best One-Line Excuse — make.fun entry.
// Writes one excuse line (1-120 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I was up at 8:59, blinked once, and woke up in the sequel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
