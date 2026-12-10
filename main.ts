// Phone Dies at 1%: One-Line Joke Contest
// Writes a single funny line about a phone dying at 1% battery
// to /output/entry.txt. Deterministic: the same line every run.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. This line is 116 characters, one line, no
// trailing newline, so it passes the gate as written.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My phone hit 1% at 11:47 p.m., so I texted 'goodbye' — then it survived long enough to autocorrect it to 'good boy'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
