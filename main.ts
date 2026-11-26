import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: Do not meet your past self. He is broke, he is smug, and he will absolutely ask you for the lottery numbers.";

// Self-check: the sealed gate needs 1-120 characters, a single line, and no
// surrounding whitespace. Fail loudly instead of shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 120 ||
  LINE.trim() !== LINE ||
  LINE.includes("\n")
) {
  throw new Error(
    `line must be 1-120 chars, single line (got ${LINE.length})`,
  );
}

// Theme guard: a warning label must read like one, starting with WARNING.
if (!LINE.startsWith("WARNING")) {
  throw new Error("line must start with WARNING");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
