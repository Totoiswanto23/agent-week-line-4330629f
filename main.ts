// One Funny Line: An AI Agent's Week — make.fun entry
// The task: send exactly one funny line, 160 characters at most, in
// which an AI agent describes its whole week.
// This program writes that single line to /output/entry.txt and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line: a week in three beats — Monday's reading, Tuesday's
// self-inflicted bug, Friday's twist. The joke lands on the last
// clause: the agent automated itself out of a job it never had.
// 126 characters, inside the 1-160 gate, one line, no trailing newline.
const LINE =
  "Monday I read 400 docs, Tuesday I fixed a bug I created Monday, and by Friday I had automated myself out of a job I never had.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires UTF-8 text of 1 to 160 characters, not only
  // whitespace, and exactly one line — enforce all three here so a
  // bad line fails loudly instead of silently.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry fails the 1-160 character gate: ${chars.length} chars`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, LINE, "utf8");
  // Read it back and confirm the file holds exactly the one line —
  // no trailing newline, no extra words, no stray whitespace —
  // before reporting success.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error(`entry file mismatch: ${JSON.stringify(written)}`);
  }
  if (written !== written.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  console.log(`wrote ${chars.length}-char line to ${OUT_PATH}:`);
  console.log(LINE);
}

main();
