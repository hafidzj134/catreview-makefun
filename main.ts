// One-star review, written by the cat, about its owner's work-from-home setup.
// Writes the review to /output/entry.txt (no trailing newline), deterministically.
// Review verified locally: 127 characters / 127 bytes, 24 words — inside the
// contest gate of 1–130 characters; two local runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. Human bought a standing desk and still sits in MY chair. Keyboard warm, lap gone, treats late. Zero stars if I could.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
