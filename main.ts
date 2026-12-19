import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";

export type Verdict = { ok: boolean; reason: string };

export function validate(text: string): Verdict {
  if (text.length < 1) return { ok: false, reason: "empty" };
  if (text.length > 199) return { ok: false, reason: "too long" };
  if (text !== text.trimEnd()) return { ok: false, reason: "trailing whitespace" };
  return { ok: true, reason: "ok" };
}

function main(): void {
  const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const verdict = validate(SENTENCE);
  if (!verdict.ok) {
    throw new Error(`invalid entry: ${verdict.reason}`);
  }
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `${SENTENCE}\n`, "utf8");
  console.log(`wrote ${SENTENCE.length} characters to ${output}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
